import { test, expect } from '../fixtures/pages';
import { createFreshBug, deleteFreshBug, type FreshBug } from './test-helpers';

test.describe('Edit Bug - update title', () => {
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

  test('should_update_bug_title', async ({ boardPage, editBugModal }) => {
    // Arrange
    await boardPage.clickBugByTitle(freshBug.title);
    await expect(editBugModal.dialog).toBeVisible();
    await expect(editBugModal.idInput).toHaveValue(String(freshBug.id));

    // Act
    await editBugModal.titleInput.fill(freshBug.updatedTitle);
    await editBugModal.save();

    // Assert
    await expect(editBugModal.dialog).toBeHidden();
    await expect(await boardPage.getBugCellByTitle(freshBug.updatedTitle)).toBeVisible();
    await expect(await boardPage.getBugCellByTitle(freshBug.title)).toHaveCount(0);

    await boardPage.clickBugByTitle(freshBug.updatedTitle);
    await expect(editBugModal.titleInput).toHaveValue(freshBug.updatedTitle);
    await editBugModal.cancel();
  });
});