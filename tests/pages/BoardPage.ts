import { Page, Locator } from '@playwright/test';

export class BoardPage {
  readonly page: Page;
  readonly newBugButton: Locator;
  readonly searchInput: Locator;
  readonly clearSearchButton: Locator;
  readonly bugsTable: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newBugButton = page.getByRole('button', { name: 'New Bug' });
    this.searchInput = page.getByRole('search', { name: 'Search bugs by title' });
    this.clearSearchButton = page.getByRole('button', { name: 'Clear search' });
    this.bugsTable = page.locator('table[aria-label="Bugs"]');
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async goto() {
    await this.page.goto('/board');
  }

  async reload() {
    await this.page.reload();
  }

  async clickNewBugButton() {
    await this.newBugButton.click();
  }

  async searchByTitle(searchTerm: string) {
    await this.searchInput.fill(searchTerm);
  }

  async clearSearch() {
    await this.clearSearchButton.click();
  }

  getBugRowByTitle(title: string): Locator {
    return this.bugsTable.locator('tbody tr', { hasText: title }).first();
  }

  async clickBugByTitle(title: string) {
    await this.getBugRowByTitle(title).click();
  }

  getBugCellByTitle(title: string): Locator {
    return this.bugsTable.getByRole('cell', { name: title, exact: true }).first();
  }

  getNoResultsMessage(): Locator {
    return this.bugsTable.getByRole('cell', { name: 'No bugs matched.', exact: true });
  }

  async waitForBugByTitle(title: string) {
    await this.getBugRowByTitle(title).waitFor({ state: 'visible', timeout: 5000 });
  }

  async waitForBugToDisappear(title: string) {
    await this.getBugRowByTitle(title).waitFor({ state: 'detached', timeout: 5000 });
  }
}
