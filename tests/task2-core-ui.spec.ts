import { test, expect } from '@playwright/test';


test.beforeEach(async ({ page }) => {
    // Common setup – go to home page
    await page.goto('/');
});

  
test('2.1 Login Flow - Valid User', async ({ page }) => {
    await page.goto('/auth/login');

    await page.getByLabel('Email').fill('customer@practicesoftwaretesting.com');
    await page.getByLabel('Password *').fill('welcome01');
    await page.getByRole('button', { name: 'Login' }).click();

    // Verify successful login
    await expect(page).toHaveURL('/account');

    // Bonus: verify user menu 
    await expect(page.getByText('My account', { exact: false })).toBeVisible();
});

 test('2.2 Login Flow - Invalid Credentials', async ({ page }) => {
    await page.goto('/auth/login');

    await page.getByLabel('Email').fill('invalid@test.com');
    await page.getByLabel('Password *').fill('wrongpassword');
    await page.getByRole('button', { name: 'Login' }).click();

    const errorMessage = page.locator('[data-test="login-error"]');
    console.log(errorMessage);

    // Soft assertions
    await expect.soft(errorMessage).toBeVisible();
    await expect.soft(errorMessage).toContainText('Invalid');
  });

 test('2.3 Product Search', async ({ page }) => {
    const searchInput = page.getByPlaceholder('Search');

    await searchInput.fill('pliers');
    await searchInput.press('Enter');

    const products = page.locator('.card');

    await expect(products.first()).toBeVisible();
    
    // Verify at least one product contains search term
    await expect(products.filter({ hasText: /pliers/i }).first()).toBeVisible();
  });

  test('2.4 Product Sorting', async ({ page }) => {
    
  });


 test('2.6 Contact Form Submission', async ({ page }) => {
    await page.goto('/contact');

    await page.getByLabel('First name').fill('Wishwa');
    await page.getByLabel('Last name').fill('Prabhathiya');
    await page.getByLabel('Email').fill('wishwa@test.com');
    await page.getByLabel('Subject').selectOption({ index: 1 });
    await page.getByLabel('Message').fill('This is a test message created for Playwright automation testing purpose only.');
    await page.getByRole('button', { name: 'Send' }).click();

    await expect(page.getByText(/Thanks for your message! We will contact you shortly./i)).toBeVisible();

  });


