# Playwright TypeScript Automation Framework

A production-ready, enterprise-grade test automation framework built with [Playwright](https://playwright.dev), [TypeScript](https://www.typescriptlang.org/) and the Playwright Test runner.

## Features

- **Page Object Model (POM)** with separated locators and methods
- **Custom fixtures** for dependency injection of page objects and API helpers
- **Multi-environment support** (DEV, QA, UAT, PROD) via `dotenv`
- **Cross-browser execution** (Chromium, Firefox, WebKit)
- **Rich reporting** with built-in HTML and Allure reports
- **Automatic failure evidence** (screenshots, videos, traces)
- **API testing** using Playwright's `request` context
- **Static code quality** with TypeScript strict mode, ESLint and Prettier
- **CI/CD ready** GitHub Actions workflow

---

## Folder Structure

```text
project-root/
├── tests/
│   ├── smoke/              # Smoke test suite
│   ├── regression/         # Regression test suite
│   └── api/                # API test suite
├── pages/                  # Page Object Model classes
│   ├── *.locators.ts       # Locator definitions
│   └── *.page.ts           # Page actions and validations
├── fixtures/               # Playwright custom fixtures
├── utils/                  # Reusable utilities
├── test-data/              # JSON test data
├── config/                 # Environment configuration
├── reports/                # HTML and Allure reports
├── screenshots/            # Failure screenshots
├── videos/                 # Failure videos
├── traces/                 # Failure traces
├── .env                    # Default environment variables
├── .env.dev / .env.qa ...  # Per-environment overrides
├── playwright.config.ts    # Playwright configuration
├── package.json
└── README.md
```

---

## Installation

1. Clone the repository and open the project folder.
2. Install Node.js **20+**.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Install Playwright browsers:

   ```bash
   npx playwright install
   ```

---

## Configuration

Environment variables are loaded from `.env` first, then overridden by `.env.{NODE_ENV|ENV}`.

| Variable           | Purpose                                           |
| ------------------ | ------------------------------------------------- |
| `NODE_ENV` / `ENV` | Target environment (`dev`, `qa`, `uat`, `prod`)   |
| `BASE_URL`         | Application under test base URL                   |
| `API_BASE_URL`     | API base URL                                      |
| `USERNAME`         | Default valid username for login tests            |
| `PASSWORD`         | Default valid password for login tests            |
| `INVALID_USERNAME` | Default invalid username for negative login tests |

Update the sample `.env.*` files with real endpoints and credentials before running against your own application.

---

## Running Tests

### Run everything

```bash
npm run test
```

### Run by suite

```bash
npm run smoke       # tests tagged with @smoke
npm run regression  # tests tagged with @regression
npm run api         # tests under tests/api
```

### Run by environment

```bash
npm run dev
npm run qa
npm run uat
npm run prod
```

These scripts set `NODE_ENV` automatically and then invoke Playwright. You can combine tags and environments using `npx playwright test` directly.

### Useful debug flags

```bash
npx playwright test --headed          # run in headed mode
npx playwright test --project=chromium --grep '@smoke'
```

---

## Architecture

### Page Object Model

Each page is split into a **locators** class and a **page** class:

- `pages/login.locators.ts` exposes the `Locator` objects.
- `pages/login.page.ts` exposes user actions (`login`, `navigate`, `getErrorMessage`) and assertions.

This separation follows the **Single Responsibility Principle** and makes selectors trivial to update without touching business logic.

### Custom Fixtures

The framework uses Playwright's `test.extend()` to inject page objects into tests:

```typescript
import { test, expect } from '../../fixtures/custom-fixtures';

test('should login', async ({ loginPage }) => {
  await loginPage.navigate();
  await loginPage.login('standard_user', 'secret_sauce');
});
```

### Environment Config

`config/env.config.ts` loads `dotenv`, validates required variables and exports a typed `envConfig` object. Both `playwright.config.ts` and the page/API helpers consume it.

### Utilities

- `utils/wait.util.ts` – explicit wait helpers avoiding arbitrary sleeps.
- `utils/random.util.ts` – random user/email/number generation using `faker`.
- `utils/api.util.ts` – reusable HTTP wrapper around Playwright `request`.
- `utils/assertion.util.ts` – common assertion helpers.
- `utils/screenshot.util.ts` – manual full-page screenshot helper.
- `utils/test-data.util.ts` – typed JSON test data reader.

---

## Reporting

### Built-in HTML report

```bash
npm run test
npm run report
```

Opens the generated HTML report in `reports/playwright-report`.

### Allure report

The framework writes Allure results to `reports/allure-results` via the `allure-playwright` reporter.

If `allure` command line is installed:

```bash
npm run allure:generate
npm run allure:open
```

Otherwise generate it with:

```bash
npx allure generate reports/allure-results --clean -o reports/allure-report
npx allure open reports/allure-report
```

### Failure evidence

Playwright automatically records the following on test failure:

- Screenshot in `screenshots/`
- Video in `videos/`
- Trace in `traces/` (view with `npx playwright show-trace`)

---

## CI/CD

The GitHub Actions workflow (`.github/workflows/playwright.yml`) performs the following on every push and pull request:

1. Checks out the repository.
2. Sets up Node.js and caches `npm` dependencies.
3. Runs `npm ci`.
4. Installs Playwright browsers with system dependencies.
5. Runs tests against the selected environment (`qa` by default).
6. Uploads HTML reports, Allure results and failure evidence as artifacts.

You can trigger the workflow manually and select the target environment.

---

## Code Quality

- **Strict TypeScript** settings are enabled in `tsconfig.json`.
- **ESLint** is configured with `@typescript-eslint` and `eslint-plugin-playwright`.
- **Prettier** enforces consistent formatting.

### Check and fix

```bash
npm run lint        # check for lint issues
npm run lint:fix    # auto-fix lint issues
npm run format      # format all files with Prettier
npm run typecheck   # run TypeScript compiler without emitting files
```

---

## Test Examples

### UI Smoke

`tests/smoke/login.smoke.spec.ts` – logs in with valid and invalid credentials.

### UI Regression

`tests/regression/home.regression.spec.ts` – validates the inventory page and logout flow.

### API

`tests/api/sample.api.spec.ts` – sample GET, POST and DELETE tests against `jsonplaceholder.typicode.com`.

---

## Notes for Production Use

- Replace `BASE_URL`, `API_BASE_URL` and credentials in `.env.*` with real application values.
- Add per-environment test data files under `test-data/` (e.g. `users.qa.json`) and load them with `loadTestData<T>('users.json')`.
- Remove or replace the sample demo application tests (`saucedemo.com`, `reqres.in`) with your own.
- For Allure HTML generation in CI, install `allure-commandline` or use a dedicated Allure publish action.
- Consider adding `auth.setup.ts` or project dependencies if your application requires authentication state shared across tests.

---

## License

MIT
