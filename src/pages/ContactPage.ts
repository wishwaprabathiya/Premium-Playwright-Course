import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactPage extends BasePage {

  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly subject: Locator;
  readonly message: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.firstName = page.getByLabel('First name');
    this.lastName = page.getByLabel('Last name');
    this.email = page.getByLabel('Email');
    this.subject = page.getByLabel('Subject');
    this.message = page.getByLabel('Message');
    this.submitButton = page.locator('[data-test="contact-submit"]');
    this.successMessage = page.locator('.alert-success');
  }

  async fillContactForm(data: {
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
  }) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.email.fill(data.email);
    await this.subject.selectOption({ label: data.subject });
    await this.message.fill(data.message);
  }

  async submitForm() {
    await this.submitButton.click();
  }

  async getSuccessMessage() {
    return this.successMessage.textContent();
  }

  async isSuccessVisible() {
    return this.successMessage.isVisible();
  }
}
