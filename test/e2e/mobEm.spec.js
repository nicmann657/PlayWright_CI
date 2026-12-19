
const { test, devices, expect } = require('@playwright/test');


test.describe('Mobile Emulation Tests', () => {
  test('should display the correct title', async ({ browser }) => {
  const context = await browser.newContext({
    ...devices['iPhone 13'],isMobile: true, viewport: { width: 390, height: 844 }, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1'
    
  });
  const page = await context.newPage();

  try {
    await page.goto('/');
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


