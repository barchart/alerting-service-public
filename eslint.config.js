export default [
	{
		ignores: [ 'docs/**', 'example/mobile/**', 'example/browser/example.js', 'test/SpecRunner.js' ]
	},
	{
		files: [ '**/*.js' ],
		rules: {
			'no-debugger': 'error',
			'no-duplicate-case': 'error',
			'no-dupe-keys': 'error',
			'no-unreachable': 'error'
		}
	}
];
