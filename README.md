mmo-cr-ios-tests

WDIO + Appium tests for the native iOS app, run on BrowserStack real devices.

- [Local](#local-development)
    - [Requirements](#requirements)
        - [Node.js](#nodejs)
    - [Setup](#setup)
    - [Project structure](#project-structure)
    - [Running the tests](#running-the-tests)
    - [Code quality](#code-quality)
    - [Reports](#reports)
    - [Copilot agents](#copilot-agents)
- [Production](#production)
- [Licence](#licence)
    - [About the licence](#about-the-licence)

## Local Development

### Requirements

#### Node.js

Please install [Node.js](http://nodejs.org/) `>= v24` and [npm](https://nodejs.org/) `>= v9`. You will find it
easier to use the Node Version Manager [nvm](https://github.com/creationix/nvm)

To use the correct version of Node.js for this application, via nvm:

```bash
nvm use
```

### Setup

Install application dependencies:

```bash
npm install
```

Create a `.env` file in the project root (or point `ENV_FILE` at another file) for local settings. Scenarios that sign in need a test account:

```bash
IOS_TEST_EMAIL=<test account email>
IOS_TEST_PASSWORD=<test account password>
```

Never commit `.env` or real credentials.

### Project structure

Tests are written in BDD style with [Cucumber](https://cucumber.io/docs/gherkin/reference/):

- `test/features/*.feature` - Gherkin scenarios, one feature per screen or journey (e.g. `addPort.feature`, `recordSpeciesWeights.feature`, `endToEndJourney.feature`)
- `test/step-definitions/*.steps.ts` - step definitions grouped by journey area (`common`, `signIn`, `home`, `tripDetails`, `port`, `gear`, `catchLocation`, `species`, `checkYourAnswers`)
- `test/page-objects/` - page objects, grouped into feature folders:
    - `base/` - `BasePage` (selector helpers, scrolling, alerts, tab bar), `BaseCatchRecordPage` (derives the heading, save and continue, yes/no radio and reference number selectors from a `pageId`) and `SearchDropdownPage` (type-to-search dropdown screens)
    - `auth/`, `home/`, `tripDetails/`, `port/`, `gear/`, `catchLocation/`, `species/`, `submission/`, `settings/` - one page object per screen
- `test/helpers/iosFlowNavigator.ts` - multi-screen journey actions (sign in, select vessel, add ports, gear, catch area, species, weights, landing storage) used by `Given I have ...` setup steps
- `test/helpers/testCredentials.ts`, `test/common/` - test credentials, date helpers and logging
- `test/support/` - custom world, parameter types (`{page}`, `{vessel}`, `{answer}`, `{portDirection}`) and hooks

Page names usable in steps such as `Then I should be on the add gear page` are registered in `test/support/pages.ts`. When adding a page there, also add its name to the `page` regex in `test/support/parameterTypes.ts` (listing longer names before any name they start with), otherwise the step will not match.

Scenarios use the `Given I have ...` steps to drive the app to the screen under test, e.g.:

```gherkin
Background:
  Given I am signed in
  And I have started a catch record for vessel ACHILLES with a trip ending today
  And I have added "Peel" as both the departure and return port
  And I am on the add gear page
```

Tags: each feature has one camelCase tag matching its file name (e.g. `@addPort`), `@skip` marks scenarios that are not yet runnable, `@rotation` resets the device to portrait after the scenario, and acceptance-criteria IDs such as `@AC1` can be used to run a single criterion.

### Running the tests

Configs live in `config/`, sharing `config/wdio.base.conf.ts`. Variables can be set in your shell or in `.env`.

Scenarios tagged `@skip` are excluded by default. Set `CUCUMBER_TAGS` to run a different [tag expression](https://cucumber.io/docs/cucumber/api/#tag-expressions), e.g. `CUCUMBER_TAGS='@addPort and not @skip' npm run test:ios:feature`.

#### Local simulator/device (Appium)

Requires Xcode and Appium with the XCUITest driver (`npm i -g appium && appium driver install xcuitest`). Place the `.ipa`/`.app` in `./app`, then:

```bash
npm run test:ios:feature
npm run test:ios:feature -- --spec ./test/features/<file>.feature
```

Optional: `IOS_DEVICE_NAME`, `IOS_PLATFORM_VERSION`, `IOS_UDID`, `IOS_BUNDLE_ID` (uninstalls the app first on a simulator), `APPIUM_NO_RESET`, `APPIUM_PORT`.

#### BrowserStack

```bash
npm run test:ios:browserstack
npm run test:ios:browserstack -- --spec ./test/features/<file>.feature
```

Requires `BROWSERSTACK_USERNAME`, `BROWSERSTACK_ACCESS_KEY` and `BROWSERSTACK_IOS_APP_URL` (the `bs://...` URL of an app already uploaded to BrowserStack). Optional: `BROWSERSTACK_DEVICE_NAME` (default `iPhone 17`), `BROWSERSTACK_OS_VERSION` (default `26`), `BROWSERSTACK_MAX_INSTANCES` (default 2, must not exceed the plan's parallel sessions).

### Code quality

The pre-commit hook runs the same checks as:

```bash
npm run format:check
npm run lint
npm run typecheck
```

Use `npm run format` and `npm run lint:fix` to fix formatting and lint issues.

### Reports

Results are written to `allure-results/`. Generate and open the Allure report with `npm run generate:report`; `npm run clean` removes previous results.

### Copilot agents

Custom GitHub Copilot agents in `.github/agents/` follow the conventions in `.github/instructions/ios-tests.instructions.md`:

- **iOS BDD Test Author** - turns a Gherkin scenario or a user story with acceptance criteria into a feature file, reusing existing steps and page objects. It presents a draft for review before changing any files.
- **iOS XML to Page Object** - turns an iOS Appium page-source XML dump into a page object in the right `test/page-objects/<category>/` folder on the right base class.

## Production

### Running the tests

Tests are run from the CDP-Portal under the Test Suites section. Before any changes can be run, a new docker image must be built, this will happen automatically when a pull request is merged into the `main` branch.
You can check the progress of the build under the actions section of this repository. Builds typically take around 1-2 minutes.

The results of the test run are made available in the portal.

## Requirements of CDP Environment Tests

1. Your service builds as a docker container using the `.github/workflows/publish.yml`
   The workflow tags the docker images allowing the CDP Portal to identify how the container should be run on the platform.
   It also ensures its published to the correct docker repository.

2. The Dockerfile's entrypoint script should return exit code of 0 if the test suite passes or 1/>0 if it fails

3. Test reports should be published to S3 using the script in `./bin/publish-tests.sh`

## Licence

THIS INFORMATION IS LICENSED UNDER THE CONDITIONS OF THE OPEN GOVERNMENT LICENCE found at:

<http://www.nationalarchives.gov.uk/doc/open-government-licence/version/3>

The following attribution statement MUST be cited in your products and applications when using this information.

> Contains public sector information licensed under the Open Government licence v3

### About the licence

The Open Government Licence (OGL) was developed by the Controller of Her Majesty's Stationery Office (HMSO) to enable
information providers in the public sector to license the use and re-use of their information under a common open
licence.

It is designed to encourage use and re-use of information freely and flexibly, with only a few conditions.
