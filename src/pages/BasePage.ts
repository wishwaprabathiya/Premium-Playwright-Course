import { Page, expect } from '@playwright/test';

export class BasePage {
  protected page: Page;
  protected baseURL: string;

  constructor(page: Page) {
    this.page = page;
    this.baseURL = 'https://practicesoftwaretesting.com';
  }

  async navigate(path: string) {
    await this.page.goto(`${this.baseURL}${path}`);
  }

  async verifyUrl(pattern: RegExp) {
    await expect(this.page).toHaveURL(pattern);
  }

  async verifyTitle(pattern: RegExp) {
    await expect(this.page).toHaveTitle(pattern);
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('load');
  }

  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
