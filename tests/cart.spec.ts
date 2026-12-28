import { test, expect } from '../fixtures/test.fixture';

test.describe('Shopping cart', () => {

    test('Add one product to cart', async ({ inventoryPage }) => {
        await inventoryPage.addToCart('Sauce Labs Backpack');

        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('Add multiple products to cart', async ({ inventoryPage }) => {
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await inventoryPage.addToCart('Sauce Labs Bike Light');

        await expect(inventoryPage.cartBadge).toHaveText('2');
    });

    test('Remove product from cart', async ({ inventoryPage }) => {
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await inventoryPage.removeFromCart('Sauce Labs Backpack');

        await expect(inventoryPage.cartBadge).toHaveCount(0);
    });
});