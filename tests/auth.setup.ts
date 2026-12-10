import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { expect, test as setup } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { getValidCredentials } from '../utilities/data/testCredentials';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const credentials = getValidCredentials();
  await loginPage.gotoHomePage();
  await loginPage.loginWithCredentials(
    credentials.userName,
    credentials.password,
  );
  await expect(page).toHaveURL(
    'https://tutorialsninja.com/demo/index.php?route=account/account',
  );

  await mkdir(dirname(authFile), { recursive: true });
  await page.context().storageState({ path: authFile });
});
