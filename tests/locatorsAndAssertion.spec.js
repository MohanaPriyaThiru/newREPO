import { test, expect } from "@playwright/test";

test("UserFacingLocator", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await expect(page).toHaveTitle("Automation Testing Practice");
  await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");
  const header = await page.getByText("Automation Testing Practice");
  console.log(await header.isVisible());
  await expect(header).toHaveText("Automation Testing Practice");
  const name = page.getByPlaceholder("Enter Name");
  console.log(await name.isEnabled());
  console.log(await name.isDisabled());
  console.log(await name.isEditable());
  await name.fill("Priya");
  await page.getByPlaceholder("Enter EMail").fill("priya@gmail.com");
  //await page.getByLabel("Phone:").fill("123465689");
  await page.getByLabel("Address:").fill("Anna Nagar");
  await page.locator("#female").check();
  await page.getByLabel("Monday").check();
  await page.waitForTimeout(5000);
  await expect(await page.getByLabel("Monday")).toBeChecked();
});
