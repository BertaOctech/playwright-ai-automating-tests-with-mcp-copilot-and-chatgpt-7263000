import { Page, Locator } from '@playwright/test';

export type SortableBugColumn = 'ID' | 'Severity' | 'Title' | 'Owner';

const columnIndexes: Record<SortableBugColumn, number> = {
  ID: 0,
  Severity: 1,
  Title: 2,
  Owner: 3,
};

export class BoardPage {
  readonly page: Page;
  readonly newBugButton: Locator;
  readonly searchInput: Locator;
  readonly clearSearchButton: Locator;
  readonly bugsTable: Locator;
  readonly bugRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newBugButton = page.getByRole('button', { name: 'New Bug' });
    this.searchInput = page.getByRole('search', { name: 'Search bugs by title' });
    this.clearSearchButton = page.getByRole('button', { name: 'Clear search' });
    this.bugsTable = page.locator('table[aria-label="Bugs"]');
    this.bugRows = this.bugsTable.locator('tbody tr[role="button"]');
  }

  async goto() {
    await this.page.goto('/board');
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

  async getBugRowByTitle(title: string): Promise<Locator> {
    return this.page.locator('table[aria-label="Bugs"] tbody tr', { hasText: title }).first();
  }

  async clickBugByTitle(title: string) {
    const row = await this.getBugRowByTitle(title);
    await row.click();
  }

  async getBugCellByTitle(title: string): Promise<Locator> {
    return this.page.getByRole('cell', { name: title, exact: true });
  }

  async getNoResultsMessage(): Promise<Locator> {
    return this.page.getByRole('cell', { name: 'No bugs matched.', exact: true });
  }

  getColumnHeader(column: SortableBugColumn): Locator {
    return this.bugsTable.getByRole('columnheader', { name: column, exact: true });
  }

  async sortBy(column: SortableBugColumn) {
    await this.getColumnHeader(column).getByRole('button', { name: column, exact: true }).click();
  }

  async getSortDirection(column: SortableBugColumn): Promise<string | null> {
    return this.getColumnHeader(column).getAttribute('aria-sort');
  }

  async getBugColumnValues(column: SortableBugColumn): Promise<string[]> {
    const rows = await this.bugRows.all();
    return Promise.all(rows.map(async (row) => (await row.locator('td').nth(columnIndexes[column]).innerText()).trim()));
  }
}
