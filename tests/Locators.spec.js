import { test, expect } from "@playwright/test";

test("XpathPractice", async ({ page }) => {
  await page.goto("https://adactinhotelapp.com/");
  //basic xpath
  await page.locator('//input[@name="username"]').fill("Trends@06208");
  await page.locator('//input[@id="password"]').fill("trends06208");
  await page.locator('//input[@class="login_button"]').click();
});
//tagNmae[text()="FullText"]
//label[text()="Mobile number, username or email"]
test("XpathPracticeContains", async ({ page }) => {
  await page.goto("https://adactinhotelapp.com/");
  //contains xpath
  /* await page.locator('//input[contains(@id,"userna")]').fill("Trends@06208");
  await page.locator('//input[@id="password"]').fill("trends06208");
  await page.locator('//input[@class="login_button"]').click(); */
  await page.locator('//a[contains(text(),"New User Regi")]').click();
});
//(//input[@class="login_input"])[2]
