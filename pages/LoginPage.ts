import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  static readonly URL = 'https://paywint-qa.netlify.app/app/login.html';

  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly togglePasswordButton: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly usernameRequiredError: Locator;
  readonly passwordRequiredError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.togglePasswordButton = page.getByTestId('toggle-password');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.errorMessage = page.getByTestId('error-message');
    this.usernameRequiredError = page.getByText('Username is required');
    this.passwordRequiredError = page.getByText('Password is required');
  }

  async goto(): Promise<void> {
    await this.page.goto(LoginPage.URL);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async togglePasswordVisibility(): Promise<void> {
    await this.togglePasswordButton.click();
  }
}
