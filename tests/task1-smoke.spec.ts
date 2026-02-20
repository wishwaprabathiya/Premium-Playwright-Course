import { test, expect } from '@playwright/test';

test('1.1 Home Page Loads', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Verify title
    await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");

    // Verify URL
    await expect(page).toHaveURL('/');

    // Verify header/logo visible
    await expect(page.locator('#Layer_1')).toBeVisible();
  });
  
test('1.2 Navigation Links Work', async ({ page }) => {
    await page.goto('/');

    // Verify navigation elements
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect (page.locator('[data-test="nav-categories"]')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();

    // Click Contact and verify URL
    await page.click('text=Contact');
    await expect(page).toHaveURL('/contact');
  });

test('1.3 Products Are Displayed', async ({ page }) => {
    await page.goto('/');

    // Locate product cards
    const products = page.locator('.card');

    // At least one product visible
    await expect(products.first()).toBeVisible();

    // Verify product name and price
    await expect(products.first().locator('.card-title')).toBeVisible();
    await expect(products.first().locator('[data-test="product-price"]')).toBeVisible();
  });

 test('1.4 Login Page Accessible', async ({ page }) => {
    await page.goto('/auth/login');

    // Verify login form fields
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Password *')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });