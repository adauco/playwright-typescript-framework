import { test, expect } from '../fixtures/test.fixture';

test('Login page fails when network is unavailable', async ({ page }) => {
    await page.route('**/*', route => route.abort());

    await expect(page.goto('/')).rejects.toThrow();
});

test('Inventory loads when product images fail', async ({ page, loginPage }) => {
    await page.route('**/*', async route => {
        if (route.request().resourceType() === 'image') {
            await route.fulfill({ status: 503 });
        } else {
            await route.continue();
        }
    });

    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page.locator('.inventory_item')).toHaveCount(6);
});