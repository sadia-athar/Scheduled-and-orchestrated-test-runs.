import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
});

test('login', async ({ page }) => {
  await expect(page).toHaveURL(/inventory/);
});

test('Add to cart item', async ({ page }) => {
  await page.locator('[data-test^="add-to-cart"]').first().click();
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.cart_item')).toBeVisible();
});

test('logout', async ({ page }) => {
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  await expect(page).toHaveURL('/');
});