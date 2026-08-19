import { test, expect } from '../../fixtures/custom-fixtures';
import users from '../../test-data/users.json';

test.describe('Home Regression @regression', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(users.validUser.username, users.validUser.password);
  });

  test('should display inventory items after login', async ({ homePage }) => {
    await homePage.verifyProductsPage();
    const itemCount = await homePage.getInventoryItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('should logout and redirect to the login page', async ({ homePage, loginPage }) => {
    await homePage.logout();
    await expect(loginPage.locators.loginButton).toBeVisible();
  });
});
