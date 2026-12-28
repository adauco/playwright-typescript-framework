import { test, expect } from '../fixtures/test.fixture';
import {
  validCredentials,
  invalidCredentials,
} from '../test-data/login.data';

test.describe('Login functionality', () => {

  test('Successful login', async ({ page, loginPage }) => {
    await loginPage.login(
        validCredentials.username,
        validCredentials.password
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  for (const data of invalidCredentials) {
    test(data.name, async ({ loginPage }) => {
      await loginPage.login(data.username, data.password);

      await expect(loginPage.errorMessage)
          .toContainText(data.error);
    });
  }
});