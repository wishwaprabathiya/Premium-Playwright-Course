import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {

  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly productImage: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('[data-test="product-name"]');
    this.productPrice = page.locator('[data-test="unit-price"]');
    this.quantityInput = page.locator('[data-test="quantity"]');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.productImage = page.locator('img');
  }

  async getProductName() {
    return this.productName.textContent();
  }

  async getProductPrice() {
    return this.productPrice.textContent();
  }

  async setQuantity(qty: number) {
    await this.quantityInput.fill(qty.toString());
  }

  async addToCart() {
    await this.addToCartButton.click();
    await this.page.waitForTimeout(5000);
    
  }

  async getImageSrc() {
    return this.productImage.getAttribute('src');
  }
}
