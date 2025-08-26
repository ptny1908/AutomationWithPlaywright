import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test('test', async ({ page }) => {
  // await page.goto('https://demoblaze.com/index.html');
  // await page.getByRole('link', { name: 'Log in' }).click();
  // await page.locator('#loginusername').click();
  // await page.locator('#loginusername').fill('pavanol');
  // await page.locator('#loginpassword').click();
  // await page.locator('#loginpassword').fill('test@123');
  // await page.getByRole('button', { name: 'Log in' }).click();
  const login = new LoginPage(page);
  const home = new HomePage(page);
    // await page.goto('https://demoblaze.com/index.html');
  await login.gotoLoginPage();
  await login.login('pavanol','test@123');
  await page.waitForTimeout(3000);

  //Home
  await home.addProductToCart('Samsung galaxy s6');

  await home.gotoCart();
  // await page.waitForTimeout(3000);

  //Cart
  await page.pause();
  const cart = new CartPage(page)
  const status = await cart.checkProductInCart('Samsung galaxy s6');

});