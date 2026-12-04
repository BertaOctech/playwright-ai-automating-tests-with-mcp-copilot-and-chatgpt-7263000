import { Page, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BoardPage } from '../pages/BoardPage';
import { CreateBugModal } from '../pages/CreateBugModal';
import { EditBugModal } from '../pages/EditBugModal';

export async function login(page: Page) {
  const loginPage = new LoginPage(page);
  await loginPage.loginWithFirstUser();
}

export async function createBug(page: Page, title: string) {
  const boardPage = new BoardPage(page);
  const createBugModal = new CreateBugModal(page);

  await boardPage.clickNewBugButton();
  await expect(createBugModal.dialog).toBeVisible();
  await createBugModal.fillBugForm({
    title,
    severity: 'mid',
    owner: 'tester',
    description: 'created by test',
  });
  await createBugModal.submit();

  await boardPage.waitForBugByTitle(title);
}

export async function deleteBugIfExists(page: Page, title: string) {
  const boardPage = new BoardPage(page);
  const editBugModal = new EditBugModal(page);

  const bugRow = boardPage.getBugRowByTitle(title);
  const count = await bugRow.count();
  if (count === 0) return;

  // click row to open edit modal
  await boardPage.clickBugByTitle(title);
  await expect(editBugModal.dialog).toBeVisible();
  await editBugModal.delete();

  await boardPage.waitForBugToDisappear(title);
}
