import { expect, Locator, Page } from '@playwright/test';
import type { UserData } from '../utilities/data/generateRandomData';
import { BasePage } from './base-page';

export class SignupPage extends BasePage {
  readonly myAccount: Locator;
  readonly register: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly telephoneInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly subscribeYesButton: Locator;
  readonly agreeCheckedMark: Locator;
  readonly continueButton: Locator;
  readonly accountCreated: Locator;
  readonly duplicateEmailmessage: Locator;

  constructor(page: Page) {
    super(page);
    this.myAccount = this.page.locator('//span[text()="My Account"]');
    this.register = this.page.locator("(//a[text()='Register'])[1]");
    this.firstNameInput = this.page.locator("//input[@id='input-firstname']");
    this.lastNameInput = this.page.locator("//input[@id='input-lastname']");
    this.emailInput = this.page.locator("//input[@id='input-email']");
    this.telephoneInput = this.page.locator("//input[@id='input-telephone']");
    this.passwordInput = this.page.locator("//input[@id='input-password']");
    this.confirmPasswordInput = this.page.locator(
      "//input[@id='input-confirm']",
    );
    this.subscribeYesButton = this.page.locator(
      "//input[@name='newsletter'][@checked='checked']",
    );
    this.agreeCheckedMark = this.page.locator("//input[@name='agree']");
    this.continueButton = this.page.locator("//input[@value='Continue']");
    this.accountCreated = this.page.locator("//div[@id='content']/h1");
    this.duplicateEmailmessage = this.page.locator(
      "//div[@class='alert alert-danger alert-dismissible']",
    );
  }

  async navigateToRegisterPage() {
    await this.myAccount.click();
    await this.register.click();
  }

  async registerWithMandatoryFields(userData: UserData) {
    await this.submitRegistration(userData);
  }

  async registerWithDuplicateEmail(userData: UserData) {
    await this.submitRegistration(userData);
  }

  private async submitRegistration(userData: UserData) {
    await this.firstNameInput.fill(userData.firstname);
    await this.lastNameInput.fill(userData.lastname);
    await this.emailInput.fill(userData.unqEmail);
    await this.telephoneInput.fill(userData.phone);
    await this.passwordInput.fill(userData.pass);
    await this.confirmPasswordInput.fill(userData.confPass);
    await this.subscribeYesButton.click();
    await this.agreeCheckedMark.click();
    await this.continueButton.click();
  }

  async verifyAccountCreatedSuccessfully(expectedText: string) {
    await expect(this.accountCreated).toContainText(expectedText);
  }

  async verifyDuplicateEmailmessage(expectedText: string) {
    await expect(this.duplicateEmailmessage).toContainText(expectedText);
  }
}
