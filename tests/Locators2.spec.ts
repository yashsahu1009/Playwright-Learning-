
const { test, expect } = require('@playwright/test');

test.only('Browser Context-Validating Error login', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    console.log(await page.title());

    const userName = page.locator('#username');
    const signIn = page.locator("#signInBtn");

    await userName.type("rahulshetty");
    await page.locator("[type='password']").type("Learning@830$3mK2");

    await signIn.click();

    console.log(await page.locator("[style*='block']").textContent());

    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    await userName.fill("");
    await userName.type("rahulshettyacademy");

    await signIn.click();

    console.log(await page.locator(".card-body a").first().textContent());

    console.log(await page.locator(".card-body a").nth(1).textContent());

});
