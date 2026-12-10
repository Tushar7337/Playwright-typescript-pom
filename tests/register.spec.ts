import { test } from './fixtures';
import * as data from '../utilities/data/this.json';
import { generateRandomData } from '../utilities/data/generateRandomData';
import { getValidCredentials } from '../utilities/data/testCredentials';

test.beforeEach('Navigate to home screen', async ({ pages }) => {
  await pages.loginPage.gotoHomePage();
});

test.describe('[@Feature-SignUp]', () => {
  test('[@P1 @Smoke] Verify user sign up with all mandatory fields', async ({
    pages,
  }) => {
    const userData = generateRandomData();

    await pages.signUpPage.navigateToRegisterPage();
    await pages.signUpPage.registerWithMandatoryFields(userData);
    await pages.signUpPage.verifyAccountCreatedSuccessfully(
      data.SignUp.accountCreated,
    );
  });

  test('[@P1] Verify error message for duplicate email while sign up', async ({
    pages,
  }) => {
    const userData = generateRandomData();
    const { userName } = getValidCredentials();
    await pages.signUpPage.navigateToRegisterPage();
    await pages.signUpPage.registerWithDuplicateEmail({
      ...userData,
      unqEmail: userName,
    });
    await pages.signUpPage.verifyDuplicateEmailmessage(
      data.SignUp.duplicateEmail,
    );
  });
});
