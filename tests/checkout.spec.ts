import { test, expect } from '../fixtures/test.fixture';
import { CheckoutPage } from '../pages/checkout.page';

test('Complete purchase successfully', async ({ page, inventoryPage }) => {
    const checkoutPage = new CheckoutPage(page);

    await test.step('Add product to cart', async () => {
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await inventoryPage.openCart();
    });

    await test.step('Complete checkout', async () => {
        await checkoutPage.startCheckout();
        await checkoutPage.fillInformation('John', 'Smith', '98042');
        await checkoutPage.continueCheckout();
        await checkoutPage.finishCheckout();
    });

    await test.step('Verify order confirmation', async () => {
        await expect(page.locator('.complete-header'))
            .toHaveText('Thank you for your order!');
    });
});