import test, { expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage";

test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page)
    login.gotoLoginPage()
    login.login('standard_user', 'secret_sauce')

})

test('checkout flow test', async ({ page }) => {

    // await page.pause()
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="inventory-list"]')).toContainText('$29.99');
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('[data-test="inventory-item-price"]')).toContainText('$29.99');
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').click();
    await page.locator('[data-test="firstName"]').fill('lakshya');
    await page.locator('[data-test="lastName"]').click();
    await page.locator('[data-test="lastName"]').fill('raghav');
    await page.locator('[data-test="postalCode"]').click();
    await page.locator('[data-test="postalCode"]').fill('202001');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="payment-info-label"]')).toBeVisible();
    await expect(page.locator('[data-test="shipping-info-label"]')).toBeVisible();
    await expect(page.locator('[data-test="total-info-label"]')).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpackcarry.')).toBeVisible();
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="checkout-complete-container"]')).toBeVisible();

})