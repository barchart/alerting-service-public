# Release Notes

## 5.0.0
**Bug Fixes**

* Socket.IO requests reject if local token acquisition fails, the connection closes, or the adapter is disposed.
* Socket.IO requests now reject after 150 seconds without a response from the server.
* Editing an alert now validates the replacement's symbols and prices before deleting the existing alert.
* Fixed an unhandled promise rejection when the HTTP adapter shuts down with a poll pending.
* HTTP requests to retrieve alerts now reject when the request fails, so callers can distinguish a failure from an empty alert list.
* HTTP trigger subscriptions now use their own polling results, preventing false deletion events after separate filtered queries.
* Failed instrument lookups are removed from the cache so the next attempt can retry.
* Socket.IO connection attempts now close their socket when they time out or the alert manager is disposed.
* HTTP and Socket.IO subscriptions can be disposed safely after the alert manager shuts down, and stopped subscriptions ignore pending poll results.
* HTTP alert, trigger, and template subscriptions now report initial records once through the change callback and new records through the creation callback.

**Technical Enhancements**

* Converted promise chains to `async`/`await`.
* Raised the minimum supported Node.js version to 24.
* Migrated the SDK from CommonJS to ES modules (ESM).
* SDK import paths no longer use the `lib/` prefix.
* Added the [`@aws-sdk/credential-providers`](https://www.npmjs.com/package/@aws-sdk/credential-providers) dependency.
* Added the [`esbuild`](https://esbuild.github.io/) dependency.
* Added the [`eslint`](https://eslint.org/) dependency.
* Added the [`jasmine`](https://github.com/jasmine/jasmine-npm) dependency.
* Added the [`jasmine-core`](https://github.com/jasmine/jasmine) dependency.
* Updated the [`@barchart/common-js`](https://www.npmjs.com/package/@barchart/common-js) package to the latest major version.
* Updated the [`gulp`](https://gulpjs.com/) package to the latest major version.
* Updated the [`gulp-awspublish`](https://www.npmjs.com/package/gulp-awspublish) package to the latest major version.
* Updated the [`gulp-rename`](https://github.com/hparra/gulp-rename) package to the latest major version.
* Updated the [`gulp-replace`](https://github.com/lazd/gulp-replace) package to the latest major version.
* Updated the [`log4js`](https://github.com/log4js-node/log4js-node) package to the latest major version.
* Updated the [`uuid`](https://github.com/uuidjs/uuid) package to the latest major version.
* Removed the [`@babel/core`](https://babeljs.io/docs/babel-core) dependency.
* Removed the [`aws-sdk`](https://www.npmjs.com/package/aws-sdk) dependency.
* Removed the [`babelify`](https://github.com/babel/babelify) dependency.
* Removed the [`browserify`](https://github.com/browserify/browserify) dependency.
* Removed the [`git-get-status`](https://www.npmjs.com/package/git-get-status) dependency.
* Removed the [`glob`](https://github.com/isaacs/node-glob) dependency.
* Removed the [`gulp-jasmine`](https://github.com/sindresorhus/gulp-jasmine) dependency.
* Removed the [`gulp-jshint`](https://github.com/spalger/gulp-jshint) dependency.
* Removed the [`jshint`](https://jshint.com/) dependency.
* Removed the [`vinyl-buffer`](https://github.com/hughsk/vinyl-buffer) dependency.
* Removed the [`vinyl-source-stream`](https://github.com/hughsk/vinyl-source-stream) dependency.
* Replaced live demo service requests in the builder tests with local fixtures.
* S3 uploads for documentation and browser examples set the `public-read` ACL explicitly.

**Configuration Changes**

* Development and CI use Yarn.

## 4.21.4
**Other**

* Removed references to HMAC (previously used for SMS validation).

## 4.21.3
**Other**

* Corrected example page failure to show modifiers for unary operators.
* Updated example page, removing HMAC text input (which is no longer used).
* Updated example page, adding support for calendar-type alerts.

## 4.21.2
**Bug Fixes**

* Correct minor issue in example page.

## 4.21.1
**Technical Enhancements**

* Added optional `environment` parameter to the `getJwtGenerator` function.

## 4.21.0
**New Features**

* Updated the `security/demo/getJwtGenerator` function to request JSON web tokens with 60 minute expiration windows.

**Technical Enhancements**

* Removed unused [`jsonwebtoken`](https://github.com/auth0/node-jsonwebtoken) library as a dependency.

## 4.20.0
**New Features**

* Added the `AlertManager.retrieveTrigger` function.

## 4.19.2
**Bug Fixes**

* Updated the `AlertManager.filterPropertiesForSymbol` function to further limit options-flow properties (to US equities, indices, and ETFs).
* Updated the `AlertManager.filterTemplatesForSymbol` function to further limit options-flow properties (to US equities, indices, and ETFs).

## 4.19.1
**Bug Fixes**

* Updated the `AlertManager.filterPropertiesForSymbol` function to further limit options-flow properties (to US equities and US indices).
* Updated the `AlertManager.filterTemplatesForSymbol` function to further limit options-flow properties (to US equities and US indices).


## 4.19.0
**New Features**

* Updated the `AlertManager.filterPropertiesForSymbol` function to exclude options-flow properties for instruments that do not have options.
* Updated the `AlertManager.filterTemplatesForSymbol` function to exclude options-flow properties for instruments that do not have options.

**Technical Enhancements**

* Updated the [`uuid`](https://github.com/uuidjs/uuid) library to the next major version.
* Added the `async` keyword to functions of the `AlertManager` class, as appropriate.
* Added the `async` keyword to functions of the `JwtProvider` class, as appropriate.

## 4.18.5
**Technical Enhancements**

* Removed unnecessary import from `JwtProvider` class.

## 4.18.4
**Technical Enhancements**

* Updated [`@barchart/marketdata-api-js`](https://github.com/barchart/marketdata-api-js) to the next major version.
* Updated [`@barchart/common-js`](https://github.com/barchart/common-js) to the latest version.

## 4.18.3
**Other**

* Added explanation of `alert_behavior` options to documentation.

**Technical Enhancements**

* Updated example UI to support new Alert Behavior strategies.
* Removed all references to deprecated `automatic_reset` attribute.

## 4.18.2
**Bug Fixes**

* Updated validation logic for the `AlertManager.assignPublisherTypeDefault` function. The `default_recipient` attribute is now required.

## 4.18.1
**Other**

* Removed the `AlertManager.configureSymbolLookup` function. Instead, to support variations in symbol validity, an `alertSystem` parameter was added to the `AlertManager.checkSymbol`, `AlertManager.filterPropertiesForSymbol`, and `AlertManager.filterTemplatesForSymbol` functions.

## 4.18.0
**New Features**

* Added the `AlertManager.configureSymbolLookup` function, allowing symbol validation logic to vary, based on the user's domain.

## 4.17.0
**New Features**

* Added `AlertManager.deletePublisherTypeDefault` function.

**Bug Fixes**

* Corrected validation logic for `PublisherTypeDefault` object creation.

**Other**

* Fixed failure of example page to properly update UI state after saving publisher settings.

## 4.16.0
**New Features**

* Added the `AlertManager.subscribeConnectionStatus` function.

**Technical Enhancements**

* Updated logic that invokes consumer-provided subscription handler functions to `catch` any uncaught errors generated by the handlers and continue operations.

## 4.15.0
**New Features**

* Added a static, undocumented function called `AlertsManager.filterPropertiesForSymbol` which determines which properties are valid for a given symbol.
* Added a static, undocumented function called `AlertsManager.filterTemplatesForSymbol` which determines which templates are valid for a given symbol.

## 4.14.0
**New Features**

* Updated the `AlertManager.checkSymbol` function to reject equity option symbols.
* Updated the `AlertManager.createAlert` function to prevent creation of an alert that targets an equity option.
* Updated the `AlertManager.createAlert` function to prevent creation of an alert that targets a futures option, which evaluates anything other than a price (or volume) property.

## 4.13.0
**New Features**

* Added support for `title` attribute on publisher objects.



## 4.12.3
**Bug Fixes**

* Improved messaging of rejected promise from `AlertManager.createAlert` when attempting to create a condition using an invalid target symbol.

## 4.12.2
**Other**

* Updated documentation to describe mechanisms for retrieving a snapshot of the current user's alerts.
* No functional changes.

## 4.12.1
**Other**

* Added documentation for starting/stopping multiple alerts to "Quick Start" section.
* Fixed JavaScript "lint" in example code.
* No functional changes.

## 4.12.0
**New Features**

* Added the `AlertManager.subscribeTemplates` function.

## 4.10.0
**New Features**

* Modified the `Template` schema, adding an optional `frequency` property.

## 4.9.0
**New Features**

* Modified the `Alert` schema, adding an optional `template_id` property. This allows an alert to reference the template it was created from.
* Modified the `AlertManager.createAlertFromTemplate` function to assign the `template_id` property to the resulting Alert object.

## 4.8.0
**New Features**

* Added the `AlertManager.updateTemplateOrder` function.

## 4.7.0
**New Features**

* Added the `AlertManager.updateTemplate` function.

## 4.5.0
**New Features**

* Added "template" entities. Templates are used to define conditions (e.g. last price > $100) without reference to a specific target (e.g. Apple stock). Templates are intended to streamline user input (when multiple, similar alerts need to be created). To support these templates, three new functions were added — `AlertManager.retrieveTemplates`, `AlertManager.createTemplate`, `AlertManager.deleteTemplate`.
* Added a utility function, called `AlertManager.createAlertFromTemplate` to "merge" templates with targets (i.e. symbols), yielding an `Schema.Alert` object that can be saved.

## 4.4.0
**New Features**

* Added the `AlertBuilder` class, which provides a mechanism for generate schema-compliant JavaScript objects.
* Added `AlertManager.forStaging` function.
* Added `AlertManager.forProduction` function.


## 4.3.0
**Technical Enhancements**

* Upgraded the [@barchart/common-js](https://github.com/barchart/common-js) library to the next major version.
* Swapped the timeout mechanism for promises used by the `AlertManager` class.


## 4.2.0
**New Features**

* Added support for additional JSON data which can be included in alert trigger history. For example, the alert trigger item for news alerts will now include a link to the news article itself.

**Other**

* Updated OpenAPI file.

## 4.1.1
**Other**

* The [documentation site](https://docs.barchart.com/alerts/#/) is now complete.

## 4.1.0
**New Features**

* Publishing alerts via mobile push notification is now supported.
* Each time an alert is triggered, a persistent ```Trigger``` object is created.
* Queries for ```Trigger``` objects are now supported.
* Subscriptions to ```Trigger``` creation, mutation, and deletion are now supported.
* The status of a ```Trigger``` can be set to _Read_ or _Unread_.

**Technical Enhancements**

* The `JwtPayload.forSigning` function now emits an object which uses standard Barchart properties (i.e. `userId` instead of `user_id` and `contextId` instead of `alert_system`).
* The `getJwtGenrator` function no longer signs tokens. Instead, it delegates token signing to a web service.
* The `refreshInterval` parameter of the `JwtProvider` constructor is now optional.
* The `JwtProvider` now applies some jitter to the `refreshInterval` parameter.
* Added `.npmrc` file to reduce the clutter contained in a published NPM package.

**Other**

* The [documentation site](https://docs.barchart.com/alerts/#/) has been expanded, clarified, and improved.



## 4.0.6
**No functional changes**

* The ```package-lock.json``` file was removed and an ```.nmprc``` file was added. Dependency locking should be managed by the SDK consumer.
* The documentation was updated (specifically, the Security section).

## 4.0.1
**Initial Public Release**

* **Visibility**
  * GitHub repository's access level changed to public.
  * Published to NPM as a [public package](https://www.npmjs.com/package/@barchart/alerts-client-js).
  * MIT License applied.
* **Documentation**
  * [JSDoc](https://jsdoc.app/) completed and updated in code files.
  * [OpenAPI](https://www.openapis.org/) definition added.
  * Documentation site [published to GitHub Pages](https://barchart.github.io/alerts-client-js/).
* **Breaking Changes**
  * All environments now require JSON Web Tokens (JWT) for authentication and authorization.
  * The ```JwtProvider``` class has been refactored and moved.
  * The ```AlertManager``` constructor now requires an ```AdapterBase``` (specifies HTTP or WebSocket).

