- npm run headed <- headed ui e2e tests on chrome
- npm run headless <- headless ui e2e tests on chrome

- npm run headed:firefox <- headed ui e2e tests on firefox
- npm run headless:firefox <- headless ui e2e tests on firefox

- npm run api <- api tests

api/apiTests.e2e.spec.ts <- api tests
api/assertions.ts <- some custom validations
api/client.ts <- api domain client, translates test intent into api calls
api/httpClient.ts <- low level communication layer, executes raw http requests

test/specs/firstTask.e2e.spec.ts <- e2e test
test/pages/BasePage.ts <- base page which is extended in other pages
test/pages/OnboardPage.ts <- onboard page, extending base page, with onboarding part of the app logic
test/pages/WalletPage.ts <- when onboarded, wallet page represents my wallets and wallet part of the app logic
test/utils/utils.ts <- reusable, helper functions (saving screenshot, generating random password)
