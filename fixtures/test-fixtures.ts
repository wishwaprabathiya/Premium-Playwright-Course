import { test as base } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { LoginPage } from '../src/pages/LoginPage';
import { ContactPage } from '../src/pages/ContactPage';
import { CartPage } from '../src/pages/CartPage';
import users from '../test-data/users.json';

type MyFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  authenticatedPage: HomePage;
  contactPage: ContactPage;
  cartPage: CartPage;
};

export const test = base.extend<MyFixtures>({

  // Home Page Fixture
  homePage: async ({ page }, use) => {
    const home = new HomePage(page);
    await home.navigate('/');
    await use(home);
  },

  // Login Page Fixture
  loginPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.navigate('/auth/login');
    await use(login);
  },

  // Contact Page Fixture
  contactPage: async ({ page }, use) => {
    const contact = new ContactPage(page);
    await contact.navigate('/contact');
    await use(contact);
  },

  // Cart Page Fixture
  cartPage: async ({ page }, use) => {
    const cart = new CartPage(page);
    await cart.navigate('/checkout');
    await use(cart);
  },

  // Authenticated Home Page Fixture (Auto Login)
  authenticatedPage: async ({ page }, use) => {

    const login = new LoginPage(page);
    await login.navigate('/auth/login');

    await login.login(
      users.validCustomer.email,
      users.validCustomer.password
    );

    const home = new HomePage(page);
    await home.waitForPageLoad();

    await use(home);

    // Teardown logic (logout after test)
    await page.getByText('Sign out').click();
  }

});

export { expect } from '@playwright/test';
