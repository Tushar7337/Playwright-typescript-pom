import { expect, test } from './fixtures';
import * as data from '../utilities/data/this.json';
import { getValidCredentials } from '../utilities/data/testCredentials';

test.describe('[@Feature-Login] Verify Login test scenarios', () => {
  test('[@P1 @Smoke] Verify user login with valid credentials', async ({
    page,
    pages,
  }) => {
    const credentials = getValidCredentials();
    // Login with valid credentials
    await pages.loginPage.gotoHomePage();
    await pages.loginPage.loginWithCredentials(
      credentials.userName,
      credentials.password,
    );
    await expect(page).toHaveURL(
      'https://tutorialsninja.com/demo/index.php?route=account/account',
    );
  });

  test('[@P1 @Regression] Verify user is unable to login with invalid credentials', async ({
    pages,
  }) => {
    // Login with invalid credentials
    await pages.loginPage.gotoHomePage();
    await pages.loginPage.loginWithInvalidCredentials(
      data.invalidData.userName,
      data.invalidData.password,
    );
    await expect(pages.loginPage.loginError).toContainText(data.errorMessage);
  });
});
