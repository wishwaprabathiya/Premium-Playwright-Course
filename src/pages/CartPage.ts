import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

  readonly cartItems: Locator;
  readonly cartItemName: Locator;
  readonly cartItemQuantity: Locator;
  readonly cartTotal: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('[data-test="product-title"]');
    this.cartItemName = page.locator('[data-test="product-title"]');
    this.cartItemQuantity = page.locator('[data-test="product-quantity"]');
    this.cartTotal = page.locator('[data-test="cart-total"]');
    
  }

  async getCartItemCount() {
     await this.cartItems.first().waitFor({ state: 'visible' });
     return await this.cartItems.count();
  }

   async getCartItemName(): Promise<string | null> {
    return await this.cartItemName.first().textContent();
  }
   async getCartItemQuantity(): Promise<string> {
    return await this.cartItemQuantity.first().inputValue();
  }

  async getCartTotal(): Promise<string | null> {
    return await this.cartTotal.textContent();
  }
 
}
