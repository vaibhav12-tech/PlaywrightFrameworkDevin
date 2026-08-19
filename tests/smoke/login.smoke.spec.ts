import { test } from '../../fixtures/custom-fixtures';
import users from '../../test-data/users.json';
import { envConfig } from '../../config/env.config';

test.describe('Login Smoke @smoke', () => {
  test('should login with valid credentials and land on inventory page', async ({ loginPage, homePage }) => {
    await loginPage.navigate();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await homePage.verifyProductsPage();
  });

  test('should display an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(envConfig.INVALID_USERNAME, 'wrong_password');
    await loginPage.assertErrorMessageContains(/Username and password do not match/);
  });
});
