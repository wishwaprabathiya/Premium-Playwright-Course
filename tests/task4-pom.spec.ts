import { test, expect } from '../fixtures/test-fixtures';
import users from '../test-data/users.json';
import { ProductPage } from '../src/pages/ProductPage';
import { CartPage } from '../src/pages/CartPage';
import { ContactPage } from '../src/pages/ContactPage';

test('Login with valid credentials', async ({ loginPage }) => {
  await loginPage.login(
    users.validCustomer.email,
    users.validCustomer.password
  );
  await loginPage.verifyUrl(/account/);
});

test('Login with invalid credentials', async ({ loginPage }) => {
  await loginPage.login('wrong@test.com', 'wrongpass');
  expect(await loginPage.isErrorVisible());
});

test('Search product', async ({ homePage }) => {
  await homePage.searchProduct('pliers');
  expect(await homePage.getProductCount()).toBeGreaterThan(0);
});

test('Sort products by name (A-Z)', async ({ homePage }) => {
  await homePage.selectSort('Name (A - Z)');
  const names = await homePage.getProductNames();
  const sorted = [...names].sort((a, b) => a.localeCompare(b));
  expect(names).toEqual(sorted);
});

test('Add product to cart', async ({ homePage, page }) => {

  const productName = 'Pliers';

  // From Home → Product
  await homePage.clickProduct(productName);
  const productPage = new ProductPage(page);
  await productPage.setQuantity(2);
  await productPage.addToCart();

  // Go to cart
  await page.goto('/checkout');
  const cartPage = new CartPage(page);
  const count = await cartPage.getCartItemCount();
  console.log(count);
  expect (count).toBeGreaterThan(0);
});

test('Submit contact form', async ({ page }) => {

  const contactPage = new ContactPage(page);
  await contactPage.navigate('/contact');
  await contactPage.fillContactForm({
    firstName: 'Wishwa',
    lastName: 'Prabhathiya',
    email: 'wishwa@test.com',
    subject: 'Customer service',
    message: 'This is a test message with more than fifty characters for validation.'
  });

  await contactPage.submitForm();

  expect(await contactPage.isSuccessVisible());
});

// test('Authenticated user can access account page', async ({ authenticatedPage, page }) => {

//   await page.goto('/account');
//   await authenticatedPage.verifyUrl(/account/);
//   await expect(page.getByText('My account')).toBeVisible();
// });
