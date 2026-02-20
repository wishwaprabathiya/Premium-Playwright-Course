import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('3.1 Keyboard Navigation - Login', async ({ page }) => {
  await page.goto('/auth/login');

  const email = page.getByLabel('Email');
  const password = page.getByLabel('Password *');
  const loginBtn = page.getByRole('button', { name: 'Login' });

  // Focus starts on email
  await email.click();
  await expect(email).toBeFocused();

  // Tab → password
  await page.keyboard.press('Tab');
  await expect(password).toBeFocused();

  // Fill password, Tab → button
  await password.fill('welcome01');
  await page.locator('[data-test="password"]').press('Tab');
  await page.locator('[data-test="login-form"] button').press('Tab');
  await expect(loginBtn).toBeFocused();

  // Fill email and submit with Enter
  await email.fill('customer@practicesoftwaretesting.com');
  await page.keyboard.press('Enter');

  // Verify login success
  await expect(page).toHaveURL('/account');
});

test('3.2 Product Image Interaction', async ({ page }) => {
  const firstProduct = page.locator('.card').first();
  await firstProduct.click();

  const mainImage = page.locator('img').first();
  const productName = page.locator('h1');
  const price = page.locator('[data-test="unit-price"]');

  await expect(mainImage).toBeVisible();
  await expect(productName).toBeVisible();
  await expect(price).toBeVisible();

  // If thumbnails exist, click and verify src change
  const thumbnails = page.locator('img').nth(1);

  if (await thumbnails.count() > 0) {
    const oldSrc = await mainImage.getAttribute('src');
    await thumbnails.first().click();
    await expect(mainImage).not.toHaveAttribute('src', oldSrc!);
  }
});

test('3.3 Add to Cart with Quantity', async ({ page }) => {
  await page.locator('.card').first().click();

  const qtyInput = page.locator('[data-test="quantity"]');
  await qtyInput.clear();
  await qtyInput.fill('3');

  const addToCartBtn = page.getByRole('button', { name: /add to cart/i });
  await addToCartBtn.click();

  const cartBadge = page.locator('[data-test="nav-cart"]');
  await expect(cartBadge).toHaveText('3');

  await page.goto('/checkout');

  const cartQty = page.locator('[data-test="product-quantity"]');
  await expect(cartQty).toHaveValue('3');
});


test('3.5 Browser Back and Forward', async ({ page }) => {
  await page.goto('/');

  await page.locator('.card').first().click();
  await expect.soft(page).toHaveURL(/product/);

  await page.goBack();
  await expect(page).toHaveURL('/');

  await page.goForward();
  await expect(page).toHaveURL(/product/);
});

test('3.6 Registration Form - Keyboard Navigation', async ({ page }) => {
  await page.goto('/auth/register');

  // First Name
  const firstName = page.getByPlaceholder('First name *');
  await firstName.fill('Wishwa');
  await expect.soft(firstName).toHaveValue('Wishwa');

  // Move to Last Name using keyboard
  await page.keyboard.press('Tab');

  const lastName = page.getByPlaceholder('Your last name *');
  await lastName.fill('Prabhathiya');
  await expect.soft(lastName).toHaveValue('Prabhathiya');

  // Date of Birth
  await page.keyboard.press('Tab');
  const dob = page.getByPlaceholder('YYYY-MM-DD');
  await dob.fill('2000-05-20');
  await expect.soft(dob).toHaveValue('2000-05-20');

  // Street
  await page.keyboard.press('Tab');
  const street = page.getByPlaceholder('Your Street *');
  await street.fill('Main Street 123');
  await expect.soft(street).toHaveValue('Main Street 123');

  // Postal Code
  await page.keyboard.press('Tab');
  const postalCode = page.getByPlaceholder('Your Postcode *');
  await postalCode.fill('81000');
  await expect.soft(postalCode).toHaveValue('81000');

  // City
  await page.keyboard.press('Tab');
  const city = page.getByPlaceholder('Your City *');
  await city.fill('Matara');
  await expect.soft(city).toHaveValue('Matara');

  // State
  await page.keyboard.press('Tab');
  const state = page.getByPlaceholder('Your State *');
  await state.fill('Southern');
  await expect.soft(state).toHaveValue('Southern');

  // Country (dropdown)
  await page.keyboard.press('Tab');
  const country = page.getByLabel('Country');
  await country.selectOption({ label: 'Sri Lanka' });
  await expect.soft(country).toHaveValue('LK');

  // Phone
  await page.keyboard.press('Tab');
  const phone = page.getByPlaceholder('Your phone *');
  await phone.fill('0712345678');
  await expect.soft(phone).toHaveValue('0712345678');

  // Email
  await page.keyboard.press('Tab');
  const email = page.getByPlaceholder('Your email *');
  await email.fill('wishwa.test@example.com');
  await expect.soft(email).toHaveValue('wishwa.test@example.com');

  
});