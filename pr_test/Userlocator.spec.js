import { test, expect } from "@playwright/test";
test("userLocator", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  await expect(page).toHaveTitle("Automation Testing Practice");
  await expect(page).toHaveURL(/automation/); //regex match , dont give ""
  await expect(page.url()).toContain("automation"); // if i use page.url() method then only i can use  toContains()
  await expect(page.url()).toMatch(/automation/); //similar to contains but use regex
  const header = await page.locator(
    '//h1[normalize-space(text())="Automation Testing Practice"]',
  );
  await expect(header).toHaveText("Automation Testing Practice");
  const name = await page.getByText("Name:").isVisible();
  console.log(name);
  const enterName = await page.getByPlaceholder("Enter Name").isEnabled();
  console.log(enterName);
  const enterNameEdit = await page.getByPlaceholder("Enter Name").isEditable();
  console.log(enterNameEdit);
  await page.getByPlaceholder("Enter Name").fill("priya");
  await page.getByLabel("Address:").fill("Anna Nagar");
  const radio = await page.getByLabel("Male", { exact: true }).isChecked();
  console.log(radio);
  await page.getByLabel("Male", { exact: true }).check();
  await expect(page.getByLabel("Male", { exact: true })).toBeChecked;
});

test("letCode", async ({ page }) => {
  await page.goto("https://letcode.in/edit");
  const logo = await page.getByAltText("letcode").isVisible();
  console.log(logo);
  await page.get;
});

test("userfacing", async ({ page }) => {
  await page.goto("https://letcode.in/edit");
  const label = await page.getByText("Enter your full Name").isVisible();
  console.log(label);
  await expect(page.getByText("Enter your full Name")).toBeVisible();

  const dis = await page
    .getByPlaceholder("Enter", { exact: true })
    .isDisabled();
  console.log(dis);
});