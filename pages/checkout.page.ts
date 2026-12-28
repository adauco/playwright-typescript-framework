import { Page } from '@playwright/test';

export class CheckoutPage {
    constructor(private readonly page: Page) {}

    async startCheckout() {
        await this.page.getByRole('button', { name: 'Checkout', exact: true }).click();
    }

    async fillInformation(firstName: string, lastName: string, zip: string) {
        await this.page.locator('#first-name').fill(firstName);
        await this.page.locator('#last-name').fill(lastName);
        await this.page.locator('#postal-code').fill(zip);
    }

    async continueCheckout() {
        await this.page.locator('#continue').click();
    }

    async finishCheckout() {
        await this.page.locator('#finish').click();
    }
}