import { test, expect } from '../fixtures/test-fixtures';
import { ProductPage } from '../src/pages/ProductPage';
import { CartPage } from '../src/pages/CartPage';
import users from '../test-data/users.json';

test('Task 5: New Customer First Purchase - Full E2E Flow', async ({
  homePage,
  loginPage,
  cartPage,
  page
}) => {

  console.log('Step 1: Navigate to Home Page');
  await homePage.navigate('/');
  await homePage.waitForProducts();


  console.log('Step 2: Search for "Pliers"');
  await homePage.searchProduct('Pliers');
  await page.waitForTimeout(2000);
  const results = await homePage.getProductNames();
  expect(results.length).toBeGreaterThan(0); 
  expect.soft(results[0]).toContain('Pliers'); 


  console.log('Step 3: Click product from results');
  await homePage.clickProduct(results[0]);
  const productPage = new ProductPage(page);


  console.log('Step 4: Verify product details');
  const name = await productPage.getProductName();
  const price = await productPage.getProductPrice();
  expect(name).toContain('Pliers'); 
  expect(price).not.toBe(''); 


  console.log('Step 5: Set quantity to 2');
  await productPage.setQuantity(2);


  console.log('Step 6: Add to cart');
  await productPage.addToCart();


  console.log('Step 7: Navigate to Cart');
    await page.goto('/checkout');
    const count = await cartPage.getCartItemCount();
    console.log(count);
    expect (count).toBeGreaterThan(0);

  console.log('Step 8: Go to Login Page');
  await homePage.goToLogin();


  console.log('Step 9: Login with valid credentials');
  await loginPage.login(
    users.validCustomer.email,
    users.validCustomer.password
  );


  console.log('Step 10: Verify login success');
  expect(await loginPage.verifyUrl(/account/)); 



  console.log('Step 11: Verify cart items persist after login');
  await homePage.goToCart();

  const postLoginQty = await cartPage.getCartItemQuantity();
  expect(postLoginQty).toBe('2'); 


  console.log('Step 12: Browser back/forward navigation');
  await page.goBack();
  expect(await loginPage.verifyUrl(/account/)); 

  await page.goForward();
  expect(await cartPage.getCartItemQuantity()).toBe('2'); 


  console.log('E2E Flow Completed Successfully');
});
