import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { validCredentials } from '../test-data/login.data';

type CustomFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
};

export const test = base.extend<CustomFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await use(loginPage);
    },

    inventoryPage: async ({ page, loginPage }, use) => {
        await loginPage.login(
            validCredentials.username,
            validCredentials.password
        );

        await use(new InventoryPage(page));
    },
});

export { expect } from '@playwright/test';