import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { LoginLocators } from './login.locators';

/**
 * Login page object exposing high-level user actions and validations.
 */
export class LoginPage extends BasePage {
  readonly locators: LoginLocators;

  constructor(page: Page, baseURL?: string) {
    super(page, baseURL);
    this.locators = new LoginLocators(page);
  }

  async navigate(): Promise<void> {
    await this.navigateTo('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.locators.usernameInput.fill(username);
    await this.locators.passwordInput.fill(password);
    await this.locators.loginButton.click();
  }

  async getErrorMessage(): Promise<string | null> {
    return this.locators.errorMessage.textContent();
  }

  async assertErrorMessageContains(text: string | RegExp): Promise<void> {
    await expect(this.locators.errorMessage).toContainText(text);
  }
}
