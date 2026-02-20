import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

  readonly searchInput: Locator;
  readonly sortDropdown: Locator;
  readonly productCards: Locator;
  readonly categoryFilters: Locator;

  // Navigation
  readonly homeLink: Locator;
  readonly contactLink: Locator;
  readonly signInLink: Locator;
  readonly cartLink: Locator;
  readonly accountLink: Locator;

  constructor(page: Page) {
    super(page);

    // Search & Sort
    this.searchInput = page.getByPlaceholder('Search');
    this.sortDropdown = page.locator('[data-test="sort"]');

    // Products
    this.productCards = page.locator('.card');
    this.categoryFilters = page.locator('[type="checkbox"]');

    // Navigation
    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.contactLink = page.getByRole('link', { name: 'Contact' });
    this.signInLink = page.getByRole('link', { name: 'Sign in' });
    this.cartLink = page.getByRole('link', { name: 'Cart' });
    this.accountLink = page.getByRole('link', { name: 'Account' });
  }

  // Search
  async searchProduct(term: string) {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
    
  }


  // Sort
  async selectSort(option: string) {
    await this.sortDropdown.selectOption({ label: option });
  }

  // Get Product Data
  async getProductNames() {
    return await this.productCards.locator('[data-test ="product-name"]').allTextContents();
  }

  async getProductPrices() {
    return await this.productCards.locator('.card-text').allTextContents();
  }

  async getProductCount() {
    return await this.productCards.count();
  }

  // Click Product
  async clickProduct(name: string) {
    await this.productCards
      .filter({ hasText: name })
      .first()
      .click();
  }

  // Filter By Category (checkbox based)
  async filterByCategory(categoryName: string) {
    await this.page
      .getByRole('checkbox', { name: categoryName })
      .check();
  }

  // Navigation Methods
  async goToContact() {
    await this.contactLink.click();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async goToLogin() {
    await this.signInLink.click();
  }

  async goToAccount() {
    await this.accountLink.click();
  }

  // Wait For Products Load
  async waitForProducts() {
    await expect(this.productCards.first()).toBeVisible();
  }
}
