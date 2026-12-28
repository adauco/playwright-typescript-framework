import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly title: Locator;
    readonly products: Locator;
    readonly productNames: Locator;
    readonly sortDropdown: Locator;
    readonly productPrices: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.title = page.locator('[data-test="title"]');
        this.products = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.productPrices = page.locator('.inventory_item_price');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
    }

    getProduct(name: string): Locator {
        return this.products.filter({ hasText: name });
    }

    async sortProducts(option: string): Promise<void> {
        await this.sortDropdown.selectOption(option);
    }

    async getPrices(): Promise<number[]> {
        const prices = await this.productPrices.allTextContents();

        return prices.map(price => Number(price.replace('$', '')));
    }

    async addToCart(name: string): Promise<void> {
        await this.getProduct(name)
            .getByRole('button', { name: 'Add to cart', exact: true })
            .click();
    }

    async removeFromCart(name: string): Promise<void> {
        await this.getProduct(name)
            .getByRole('button', { name: 'Remove', exact: true })
            .click();
    }

    async openCart(): Promise<void> {
        await this.cartLink.click();
    }
}