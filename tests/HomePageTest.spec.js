const { test, expect } = require('@playwright/test');

test('Home page',async({page})=>{
await page.goto('https://demoblaze.com/index.html');
const pageTitle = await page.title();
console.log('Page tile is:',pageTitle);
await expect(page).toHaveTitle('STORE');
})