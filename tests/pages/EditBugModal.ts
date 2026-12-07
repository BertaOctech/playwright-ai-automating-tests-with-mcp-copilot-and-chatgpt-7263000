import { Page, Locator } from '@playwright/test';

export class EditBugModal {
  readonly page: Page;
  readonly dialog: Locator;
  readonly idInput: Locator;
  readonly titleInput: Locator;
  readonly saveButton: Locator;
  readonly deleteButton: Locator;
  readonly cancelButton: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dialog = page.getByRole('dialog', { name: /Edit bug/ });
    this.idInput = this.dialog.getByLabel('ID');
    this.titleInput = this.dialog.getByLabel('Title');
    this.saveButton = this.dialog.getByRole('button', { name: 'Save', exact: true });
    this.deleteButton = this.dialog.getByRole('button', { name: 'Delete' });
    this.cancelButton = this.dialog.getByRole('button', { name: 'Cancel' });
    this.closeButton = this.dialog.getByRole('button', { name: 'Close' });
  }

  async save() {
    await this.saveButton.click();
    await this.dialog.waitFor({ state: 'hidden' });
  }

  async close() {
    await this.closeButton.click();
    await this.dialog.waitFor({ state: 'hidden' });
  }

  async clickBackdrop() {
    await this.dialog.click({ position: { x: 1, y: 1 } });
  }

  async pressEscape() {
    await this.page.keyboard.press('Escape');
    await this.dialog.waitFor({ state: 'hidden' });
  }

  async delete() {
    await this.deleteButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
    // Wait for modal to close
    await this.page.waitForSelector('[role="dialog"]', { state: 'hidden' });
  }

  async isVisible(): Promise<boolean> {
    return await this.dialog.isVisible().catch(() => false);
  }
}
