import gulp from 'gulp';

import { execFile, execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';

import { fromIni } from '@aws-sdk/credential-providers';
import awspublish from 'gulp-awspublish';
import esbuild from 'esbuild';
import git from 'gulp-git';
import merge from 'merge-stream';
import prompt from 'gulp-prompt';
import rename from 'gulp-rename';
import replace from 'gulp-replace';

const push = promisify(git.push);
const tag = promisify(git.tag);

function getVersionFromPackage() {
	return JSON.parse(fs.readFileSync('./package.json', 'utf8')).version;
}

function getReleaseBranchRefspec() {
	const branch = execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();

	if (!branch) {
		throw new Error('Release requires a checked-out branch. HEAD is detached.');
	}

	const ref = `refs/heads/${branch}`;

	return `${ref}:${ref}`;
}

gulp.task('ensure-release-branch', (cb) => {
	getReleaseBranchRefspec();

	cb();
});

gulp.task('ensure-clean-working-directory', (cb) => {
	execFile('git', [ 'status', '--porcelain' ], (error, stdout) => {
		if (error) {
			return cb(error);
		}

		if (stdout.trim()) {
			return cb(new Error('Unable to proceed, your working directory is not clean.'));
		}

		cb();
	});
});

gulp.task('bump-choice', () => {
	const processor = prompt.prompt({
		type: 'list',
		name: 'bump',
		message: 'What type of bump would you like to do?',
		choices: ['patch', 'minor', 'major'],
	}, (res) => {
		global.bump = res.bump;
	});

	return gulp.src(['./package.json']).pipe(processor);
});

gulp.task('bump-version', (cb) => {
	execFile('yarn', [ 'version', `--${global.bump || 'patch'}`, '--no-git-tag-version' ], cb);
});

gulp.task('embed-version', () => {
	const version = getVersionFromPackage();

	const sdk = gulp.src(['./lib/index.js'])
		.pipe(replace(/^const version = '[0-9]+\.[0-9]+\.[0-9]+';$/m, `const version = '${version}';`))
		.pipe(gulp.dest('./lib/'));

	const coverpage = gulp.src(['./docs/_coverpage.md'])
		.pipe(replace(/[0-9]+\.[0-9]+\.[0-9]+/g, version))
		.pipe(gulp.dest('./docs/'));

	return merge(sdk, coverpage);
});

gulp.task('commit-changes', () => {
	return gulp.src(['./', './test/', './package.json', './lib/index.js', './docs/_coverpage.md', './example/browser/example.js'])
		.pipe(git.add())
		.pipe(git.commit('Release. Bump version number'));
});

gulp.task('push-changes', () => push('origin', getReleaseBranchRefspec(), { args: '--no-follow-tags' }));

gulp.task('create-tag', async () => {
	const branchRefspec = getReleaseBranchRefspec();
	const version = getVersionFromPackage();
	const tagRef = `refs/tags/${version}`;

	await push('origin', branchRefspec, { args: '--no-follow-tags' });
	await tag(version, 'Release ' + version);
	await push('origin', `${tagRef}:${tagRef}`, { args: '--no-follow-tags' });
});

gulp.task('build-example-bundle', () => {
	return esbuild.build({
		entryPoints: [ './example/browser/js/startup.js' ],
		bundle: true,
		outfile: './example/browser/example.js',
		target: 'es2018'
	});
});

gulp.task('build-test-bundle', () => {
	const contents = fs.globSync('test/specs/**/*.js', { exclude: [ 'test/specs/builder/AlertBuilderSpec.js' ] }).sort()
		.map((file) => `import ${JSON.stringify(`./${file.split(path.sep).join('/')}`)};`)
		.join('\n');

	return esbuild.build({
		stdin: { contents, resolveDir: import.meta.dirname },
		bundle: true,
		outfile: './test/SpecRunner.js'
	});
});

gulp.task('build', gulp.series('build-example-bundle'));

gulp.task('upload-example-page-to-S3', () => {
	let publisher = awspublish.create({
		region: 'us-east-1',
		params: {
			Bucket: 'barchart-examples'
		},
		credentials: fromIni({profile: 'default'})
	});

	let headers = {'Cache-Control': 'no-cache', 'x-amz-acl': 'public-read'};
	let options = {};

	return gulp.src(['./example/browser/example.html', './example/browser/example.js', './example/browser/example.css'], { encoding: false })
		.pipe(rename((path) => {
			path.dirname = 'alerts-client-js';
		}))
		.pipe(publisher.publish(headers, options))
		.pipe(publisher.cache())
		.pipe(awspublish.reporter());
});

gulp.task('deploy-example-page', gulp.series('upload-example-page-to-S3'));

gulp.task('upload-documentation-site-to-S3', () => {
	let publisher = awspublish.create({
		region: 'us-east-1',
		params: {
			Bucket: 'docs.barchart.com'
		},
		credentials: fromIni({profile: 'default'})
	});

	let headers = {'Cache-Control': 'no-cache', 'x-amz-acl': 'public-read'};
	let options = {};

	return gulp.src(['./docs/**'], { encoding: false })
		.pipe(rename((filePath) => {
			filePath.dirname = path.join('alerts', filePath.dirname);
		}))
		.pipe(publisher.publish(headers, options))
		.pipe(publisher.cache())
		.pipe(awspublish.reporter());
});

gulp.task('deploy-documentation', gulp.series('upload-documentation-site-to-S3'));

gulp.task('execute-browser-tests', () => {
	return spawn('yarn', [ 'exec', 'jasmine', 'test/SpecRunner.js' ], { stdio: 'inherit' });
});

gulp.task('execute-node-tests', () => {
	return spawn('yarn', [ 'exec', 'jasmine', 'test/specs/**/*.js', 'test/PackageExportsSpec.js' ], { stdio: 'inherit' });
});

gulp.task('execute-tests', gulp.series(
	'build-test-bundle',
	'execute-browser-tests',
	'execute-node-tests'
));

gulp.task('test', gulp.series('execute-tests'));

gulp.task('release', gulp.series(
	'ensure-release-branch',
	'ensure-clean-working-directory',
	'bump-choice',
	'bump-version',
	'embed-version',
	'execute-tests',
	'build-example-bundle',
	'commit-changes',
	'create-tag',
	'deploy-example-page',
	'deploy-documentation'
));

gulp.task('watch', () => {
	return gulp.watch([ './lib/**/*.js', './example/browser/js/**/*.js' ], gulp.series('build-example-bundle'));
});

gulp.task('lint', () => {
	return spawn('yarn', [ 'lint' ], { stdio: 'inherit' });
});

gulp.task('default', gulp.series('lint'));
