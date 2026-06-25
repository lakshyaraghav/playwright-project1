import test, { expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";
import { Homepage } from "../pages/homepage";


let home:Homepage;

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.gotoLoginPage()
    await loginPage.login('standard_user', 'secret_sauce');

    home= new Homepage(page);
})

test('Sorting A to Z', async ({ page }) => {
    const home= new Homepage(page)

    await expect(home.getSortDropdown).toHaveValue('az')
    const names = await home.getInventoryItemName.allTextContents();
    const sortedNames = [...names].sort();
    expect(names).toEqual(sortedNames);
})

test('Sorting filter check Z to A', async ({ page }) => {
    const dropdown = home.getSortDropdown
    await dropdown.selectOption('za')
    await expect(home.getSortDropdown).toHaveValue('za')

    const names = await home.getInventoryItemName.allTextContents();
    const sortedNames = [...names].sort().reverse();
    expect(names).toEqual(sortedNames);
    await page.close()

})

test("Sorting price low to High", async ({ page }) => {
    const dropdown = home.getSortDropdown
    await dropdown.selectOption('lohi')
    await expect(home.getSortDropdown).toHaveValue('lohi');

    const price = await home.getInventoryItemPrice.allTextContents()
    const n = price.map(p => parseFloat(p.replace('$', '')));

    const sortedPrice = [...n].sort((a, b) => a - b)
    expect(n).toEqual(sortedPrice)

})

test("Sorting high to Low", async ({ page }) => {

    // await page.pause();
    const dropdown = home.getSortDropdown
    await dropdown.selectOption('hilo');
    await expect(home.getSortDropdown).toHaveValue('hilo');

    const price = await home.getInventoryItemPrice.allTextContents()
    const n = price.map(p => parseFloat(p.replace('$', '')));
    const sortedPrice = [...n].sort((a, b) => b - a)

    expect(n).toEqual(sortedPrice);
})

test("Toggle bar check", async ({ page }) => {
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await expect(page.locator('[data-test="about-sidebar-link"]')).toMatchAriaSnapshot(`
    - link "About":
      - /url: https://saucelabs.com/
    `);
    await expect(page.locator('[data-test="logout-sidebar-link"]')).toMatchAriaSnapshot(`
    - link "Logout":
      - /url: "#"
    `);
    await expect(page.locator('[data-test="reset-sidebar-link"]')).toMatchAriaSnapshot(`
    - link "Reset App State":
      - /url: "#"
    `);
    await expect(page.locator('[data-test="inventory-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="about-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();
    await expect(page.locator('[data-test="reset-sidebar-link"]')).toBeVisible();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/')
})

test('Footer element check', async ({ page }) => {
    // await page.pause()
    await expect(home.getTwitterLoc).toBeVisible();
    await expect(home.getFaceBookLoc).toBeVisible();
    await expect(home.getLinkdln).toBeVisible();
    await expect(home.getTwitterLoc).toMatchAriaSnapshot(`
    - link "Twitter":
      - /url: https://twitter.com/saucelabs
    `);
    await expect(home.getFaceBookLoc).toMatchAriaSnapshot(`
    - link "Facebook":
      - /url: https://www.facebook.com/saucelabs
    `);
    await expect(home.getLinkdln).toMatchAriaSnapshot(`
    - link "LinkedIn":
      - /url: https://www.linkedin.com/company/sauce-labs/
    `);
})

