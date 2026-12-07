---
applyTo: '**'
description: 'Conventions for the mmo-cr-ios-tests WebdriverIO + Appium + Cucumber iOS test suite'
---

# mmo-cr-ios-tests conventions

End-to-end tests for the native iOS **Record Your Catch** app: Cucumber BDD on WebdriverIO 9 + Appium (XCUITest), run locally or on BrowserStack. TypeScript ESM; imports include the `.ts` extension. iOS only — never add Android/UiAutomator2 selectors or capabilities.

## Layout

| Path                               | Purpose                                                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `test/features/*.feature`          | One feature per screen or journey                                                                                         |
| `test/step-definitions/*.steps.ts` | `common`, `signIn`, `home`, `tripDetails`, `port`, `gear`, `catchLocation`, `species`, `checkYourAnswers`                 |
| `test/page-objects/base/`          | `BasePage`, `BaseCatchRecordPage`, `SearchDropdownPage`                                                                   |
| `test/page-objects/<category>/`    | `auth`, `home`, `tripDetails`, `port`, `gear`, `catchLocation`, `species`, `submission`, `settings`                       |
| `test/helpers/iosFlowNavigator.ts` | Multi-screen journey actions for `Given I have ...` setup steps                                                           |
| `test/helpers/testCredentials.ts`  | `getIosTestCredentials()` (`IOS_TEST_EMAIL` / `IOS_TEST_PASSWORD`)                                                        |
| `test/common/`                     | `logger.ts` (`logStep`, `logInfo`, `logWarn`, `logError`), `dateHelper.ts` (`datePartsFromToday`, `formatDate`)           |
| `test/support/`                    | `pages.ts` (`{page}` registry), `parameterTypes.ts`, `world.ts` (`CatchRecordWorld`), `hooks.ts` (close app, `@rotation`) |
| `config/`                          | `wdio.base.conf.ts` (loads `.env`), `wdio.ios.conf.ts`, `wdio.browserstack.conf.ts`                                       |

## Page objects

- One class per screen in its category folder: camelCase `<name>Page.ts`, named class plus default singleton (`export default new AddPortPage();`).
- Use the most specific base class and never redeclare what it provides:
    - `BasePage` — `selector(name)` (`~name`), `textField(name)`, `staticText(name, { value?, index? })`, `scrollToElement`, `scrollToElementIfExisting`, `scrollAndClickIfExisting`, alert/context helpers, `branding`, `languageToggle`, tab-bar getters.
    - `BaseCatchRecordPage` — set `protected override pageId = '<id>'` to get `heading`, `saveContinueButton`, `referenceNumber`, `radioGroup`, `radioOption`/`yesOption`/`noOption`, `selectYesNo`, `continueToNextStep`, `backButton` from `CatchRecord.<id>.*`.
    - `SearchDropdownPage` — "Type to search" screens: `searchField`, `searchResult(value)`, `enterSearch`, `selectFromSearch`.
- Selector priority: `~accessibilityId` → `-ios predicate string:` / `-ios class chain:` → narrow XPath on observed `XCUIElementType*` attributes. Never guess an identifier.
- Getters return elements without `await`. Actions log with `logStep`, scroll before touching possibly off-screen elements and wait on element state — never `driver.pause()`.

## Steps and features

- No raw `$()` / `$$()` in step definitions; use page objects or `iosFlowNavigator`.
- Reuse existing step wording; generic `{page}` steps live in `common.steps.ts`.
- `Given I have ...` = setup via `iosFlowNavigator`; `When I ...` = action under test.
- A new `{page}` needs a key in `pages.ts` **and** the same name in the literal regex in `parameterTypes.ts` (longer names first).
- Share scenario state through `CatchRecordWorld` (`async function (this: CatchRecordWorld, ...)`).
- Tags: one camelCase feature tag matching the file name (`endToEndJourney.feature` uses `@endToEnd`); scenario-level `@skip`, `@rotation`, and criterion IDs (`@AC1`, `@EC2`, `@ES3`) as tags, not in scenario names.
- Never hardcode credentials or trip dates.

## Commands

```bash
npm run typecheck && npm run lint && npm run format:check   # pre-commit checks
npm run test:ios:feature -- --spec ./test/features/<file>.feature
npm run test:ios:browserstack -- --spec ./test/features/<file>.feature
CUCUMBER_TAGS='@addPort and not @skip' npm run test:ios:feature
```

Only run device tests when the app, Appium/BrowserStack and `.env` are available. Never commit `.env` or secrets.
