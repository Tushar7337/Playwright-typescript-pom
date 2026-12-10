# Playwright Page Object Model with TypeScript

This repository demonstrates the implementation of the Page Object Model (POM) design pattern with Playwright. This project is designed to provide a robust and maintainable testing framework for web applications using Playwright and TypeScript, with a focus on the Page Object Model pattern. The site under test is [QA Fox](https://tutorialsninja.com/demo/index.php?route=common/home) , a demo eCommerce store.

## Built With

- [Playwright](https://playwright.dev)
- [TypeScript](https://www.typescriptlang.org/)

## Installation

Install Node.js 20.19 or later, then install the project dependencies and
Chromium:

```bash
npm install
npx playwright install chromium
```

For local login, authenticated search, and duplicate-registration tests, copy
the example environment file and provide credentials for a registered test
account:

```powershell
Copy-Item .env.example .env
```

Edit `.env` with the test account's email and password. The actual `.env` file
is ignored by Git; do not commit real credentials.

In GitHub Actions, configure `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` as
repository or environment secrets. CI installs Chromium with its system
dependencies. ESLint, Prettier, and TypeScript checks are installed with the
development dependencies.

## Execution

- Run all the test cases from the "./tests" folder
  ```bash
  npm test
  ```
  Search tests run a one-time authentication setup and reuse saved browser state;
  the generated state file is ignored by Git.
- Run test cases for a specific file
  ```bash
  npx playwright test tests/{file-name.spec.ts}
  ```
- Run test cases in headed mode
  ```bash
  npx playwright test --headed
  ```
- Run test cases using trace
  ```bash
  npx playwright test --trace on
  npx playwright show-report
  ```
- Run test cases with a specific browser
  ```bash
  npx playwright test --project chromium
  ```
- Check lint, formatting, and TypeScript types
  ```bash
  npm run check
  ```
- Fix lint and formatting issues
  ```bash
  npm run lint:fix
  npm run format
  ```
