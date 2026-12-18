# @barchart/alerts-client-js/example/browser

### Overview

A simple reference application which demonstrates the capabilities of the Barchart Alerting Service using this SDK.

### Running the Application

Two options exist:

* Load the `example.html` page in the `browser` folder in a web browser.
* Load the hosted version of the page at https://examples.aws.barchart.com/alerts-client-js/example.html.

### Application Architecture

#### Source Files

This is a single-page browser application written with [Knockout.js](https://knockoutjs.com/), consisting of three source files:

* `example.html` — Initial HTML page with [Knockout.js](https://knockoutjs.com/) templates and reactive data bindings.
* `js/startup.js` — JavaScript source, including Knockout.js observables, data models, and event-handling functions.
* `example.css` — Simple stylesheet.

#### Build

Run these commands from the repository root with Node.js 24 to generate the JavaScript bundle used by `example.html`.

```shell
yarn install --frozen-lockfile
yarn build
```
