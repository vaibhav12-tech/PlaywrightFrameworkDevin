import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { HomePage } from '../pages/home.page';
import { ApiHelper } from '../utils/api.util';
import { envConfig } from '../config/env.config';

/**
 * Custom Playwright fixtures that inject page objects and API helpers into tests.
 * Import `test` and `expect` from this file instead of `@playwright/test`.
 */
export interface TestFixtures {
  loginPage: LoginPage;
  homePage: HomePage;
  apiHelper: ApiHelper;
}

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page, envConfig.BASE_URL));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page, envConfig.BASE_URL));
  },

  apiHelper: async ({ request }, use) => {
    await use(new ApiHelper(request, envConfig.API_BASE_URL));
  },
});

export { expect } from '@playwright/test';
