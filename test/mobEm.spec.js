
const { test, devices, expect } = require('@playwright/test');


test.describe('Mobile Emulation Tests', () => {
  test('should display the correct title', async ({ browser }) => {
  const context = await browser.newContext({
    ...devices['iPhone 13'],
    
  });
  const page = await context.newPage();

  try {
    await page.goto('https://www.google.com');
    await expect(page).toHaveTitle('Google');
  } finally {
    await context.close();
  }
});

const visits = ["https://www.google.com", "https://www.bing.com", "https://www.yahoo.com"];

visits.forEach((url) => {

test(`Visit ${url} and check title`,{tag:'@smoke'},async({page}) =>{
  await page.goto(url);
  await expect(page).toHaveTitle(url.includes('google') ? 'Google' : url.includes('bing') ? 'Search - Microsoft Bing' : /.*Yahoo.*/);
  /*
  await page.click('text=Sign in');
  await expect(page).toHaveTitle(/.*Sign in.*\//);
  await page.screenshot({path: 'yahoo-signin.png', fullPage: true});
  */
});

});

});


