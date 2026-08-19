import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { HomeLocators } from './home.locators';

/**
 * Home page object covering product inventory and logout flows.
 */
export class HomePage extends BasePage {
  readonly locators: HomeLocators;

  constructor(page: Page, baseURL?: string) {
    super(page, baseURL);
    this.locators = new HomeLocators(page);
  }

  async verifyProductsPage(): Promise<void> {
    await expect(this.locators.productsTitle).toContainText('Products');
    await expect(this.locators.inventoryContainer).toBeVisible();
  }

  async getInventoryItemCount(): Promise<number> {
    return this.locators.inventoryItems.count();
  }

  async openMenu(): Promise<void> {
    await this.locators.menuButton.click();
  }

  async logout(): Promise<void> {
    await this.openMenu();
    await this.locators.logoutLink.click();
  }

  async assertOnInventoryPage(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory.html/);
  }
}
