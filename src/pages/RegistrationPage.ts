import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegistrationPage extends BasePage {

  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly dob: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly country: Locator;
  readonly postcode: Locator;
  readonly phone: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    super(page);

    this.firstName = page.getByPlaceholder('First name *');
    this.lastName = page.getByPlaceholder('Your last name *');
    this.dob = page.getByPlaceholder('YYYY-MM-DD');
    this.address = page.getByPlaceholder('Your Street *');
    this.postcode = page.getByPlaceholder('Your Postcode *');
    this.city = page.getByPlaceholder('Your City *');
    this.state = page.getByPlaceholder('Your State *');
    this.country = page.getByLabel('Country');
    this.phone = page.getByPlaceholder('Your phone *');
    this.email = page.getByPlaceholder('Your email *');
    this.password = page.getByPlaceholder('Your password *');
    this.registerButton = page.getByRole('button', { name: 'Register' });
  }

  async fillRegistrationForm(data: any) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.dob.fill(data.dob);
    await this.address.fill(data.address);
    await this.postcode.fill(data.postcode);
    await this.city.fill(data.city);
    await this.state.fill(data.state);
    await this.country.selectOption({ label: data.country });
    await this.phone.fill(data.phone);
    await this.email.fill(data.email);
    await this.password.fill(data.password);
  }

  async submitRegistration() {
    await this.registerButton.click();
  }
}
