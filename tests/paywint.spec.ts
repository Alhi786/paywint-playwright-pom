import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

const VALID_USERNAME = 'student';
const VALID_PASSWORD = 'Password123';

test.describe('Login Page', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('valid login reaches the dashboard', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);

    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.welcomeHeading).toHaveText('Welcome, student!');
  });

  test('empty fields show required validation errors', async ({ page }) => {
    await loginPage.login('', '');

    await expect(loginPage.usernameRequiredError).toBeVisible();
    await expect(loginPage.passwordRequiredError).toBeVisible();
    await expect(page).toHaveURL(/login/);
  });

  test('wrong password shows invalid credentials error', async ({ page }) => {
    await loginPage.login(VALID_USERNAME, 'wrongpass');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Your username or password is invalid!'
    );
    await expect(page).toHaveURL(/login/);
  });

  test('account locks after 3 failed login attempts', async ({ page }) => {
    for (let attempt = 0; attempt < 3; attempt++) {
      await loginPage.login(VALID_USERNAME, 'wrongpass');
    }

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(/locked/i);
    await expect(loginPage.loginButton).toBeDisabled();
    await expect(page).toHaveURL(/login/);
  });

  test('Show / Hide password toggle switches input type', async () => {
    await loginPage.passwordInput.fill(VALID_PASSWORD);

    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.togglePasswordButton).toHaveText('Show');

    await loginPage.togglePasswordVisibility();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
    await expect(loginPage.togglePasswordButton).toHaveText('Hide');

    await loginPage.togglePasswordVisibility();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.togglePasswordButton).toHaveText('Show');
  });
});

test.describe('Dashboard Page', () => {
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);
    await expect(page).toHaveURL(/dashboard/);
  });

  test('displays 5 initial products in the table', async () => {
    await expect(dashboardPage.productRows).toHaveCount(5);
    await expect(dashboardPage.productCount).toHaveText(
      'Showing 5 of 5 products'
    );
  });

  test('search filters products live by name', async () => {
    await dashboardPage.searchProduct('keyboard');

    await expect(dashboardPage.productRows).toHaveCount(1);
    await expect(dashboardPage.productNames.first()).toHaveText(
      'Mechanical Keyboard'
    );
    await expect(dashboardPage.productCount).toHaveText(
      'Showing 1 of 5 products'
    );
  });

  test('adding a product appends a new row to the table', async () => {
    await dashboardPage.addProduct('Webcam');

    await expect(dashboardPage.productRows).toHaveCount(6);
    await expect(
      dashboardPage.productNames.filter({ hasText: 'Webcam' })
    ).toBeVisible();
    await expect(dashboardPage.productCount).toHaveText(
      'Showing 6 of 6 products'
    );
  });

  test('logout returns to the login page', async ({ page }) => {
    await dashboardPage.logout();

    await expect(page).toHaveURL(/login/);
  });
});
