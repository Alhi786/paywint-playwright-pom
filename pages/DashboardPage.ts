import { type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly welcomeHeading: Locator;
  readonly productCount: Locator;
  readonly productRows: Locator;
  readonly productNames: Locator;
  readonly searchInput: Locator;
  readonly newProductInput: Locator;
  readonly addProductButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeHeading = page.getByTestId('welcome');
    this.productCount = page.getByTestId('count');
    this.productRows = page.getByTestId('product-row');
    this.productNames = page.getByTestId('product-name');
    this.searchInput = page.getByTestId('search');
    this.newProductInput = page.getByTestId('new-product');
    this.addProductButton = page.getByRole('button', { name: 'Add product' });
    this.logoutButton = page.getByRole('button', { name: 'Log out' });
  }

  async searchProduct(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async addProduct(name: string): Promise<void> {
    await this.newProductInput.fill(name);
    await this.addProductButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
