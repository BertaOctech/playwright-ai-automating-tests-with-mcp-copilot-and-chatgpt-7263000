import { test, expect } from '../fixtures/pages';
import { createFreshBug, deleteFreshBug, type FreshBug } from './test-helpers';

test.describe('Edit Bug - backdrop preserves title edit', () => {
  let freshBug!: FreshBug;

  test.beforeEach(async ({ page, loginPage, boardPage, createBugModal }) => {
    await loginPage.loginWithFirstUser();
    freshBug = await createFreshBug(page, boardPage, createBugModal);
    await expect(await boardPage.getBugCellByTitle(freshBug.title)).toBeVisible();
    expect(await boardPage.getBugIdByTitle(freshBug.title)).toBe(String(freshBug.id));
  });

  test.afterEach(async ({ request }) => {
    if (freshBug?.id) await deleteFreshBug(request, freshBug.id);
  });

  test('should_keep_title_edit_open_after_backdrop_click', async ({ boardPage, editBugModal }) => {
    // Arrange
    await boardPage.clickBugByTitle(freshBug.title);
    await expect(editBugModal.dialog).toBeVisible();
    await editBugModal.titleInput.fill(freshBug.updatedTitle);

    // Act
    await editBugModal.clickBackdrop();

    // Assert
    await expect(editBugModal.dialog).toBeVisible();
    await expect(editBugModal.titleInput).toHaveValue(freshBug.updatedTitle);
    await expect(await boardPage.getBugCellByTitle(freshBug.title)).toBeVisible();
    await editBugModal.cancel();
  });
});