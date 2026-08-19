import { Page } from '@playwright/test';
import { WaitUtils } from '../utils/wait.util';

/**
 * Abstract base page providing common navigation and wait helpers.
 * All concrete page objects extend this class.
 */
export abstract class BasePage {
  readonly waitUtils: WaitUtils;

  protected constructor(
    protected readonly page: Page,
    protected readonly baseURL?: string,
  ) {
    this.waitUtils = new WaitUtils(page);
  }

  async navigateTo(path = '/'): Promise<void> {
    const targetURL = this.baseURL ? `${this.baseURL.replace(/\/$/, '')}${path}` : path;
    await this.page.goto(targetURL, { waitUntil: 'load' });
  }

  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  async getPageUrl(): Promise<string> {
    return this.page.url();
  }
}
