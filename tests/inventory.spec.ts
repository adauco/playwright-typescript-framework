import { test, expect } from '../fixtures/test.fixture';

test.describe('Product inventory', () => {

    test('Inventory page loads successfully', async ({ inventoryPage }) => {
        await expect(inventoryPage.title).toHaveText('Products');
    });

    test('All six products are displayed', async ({ inventoryPage }) => {
        await expect(inventoryPage.products).toHaveCount(6);
    });

    test('Specific product is displayed', async ({ inventoryPage }) => {
        await expect(
            inventoryPage.getProduct('Sauce Labs Backpack')
        ).toBeVisible();
    });

    test('All product names are correct', async ({ inventoryPage }) => {
        const expectedNames: string[] = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)',
        ];

        await expect(inventoryPage.productNames)
            .toHaveText(expectedNames);
    });

    test('Sort products by price: low to high', async ({ inventoryPage }) => {
        await inventoryPage.sortProducts('lohi');

        const prices = await inventoryPage.getPrices();
        const expected = [...prices].sort((a, b) => a - b);

        expect(prices).toEqual(expected);
    });

    test('Sort products by price: high to low', async ({ inventoryPage }) => {
        await inventoryPage.sortProducts('hilo');

        const prices = await inventoryPage.getPrices();
        const expected = [...prices].sort((a, b) => b - a);

        expect(prices).toEqual(expected);
    });
});