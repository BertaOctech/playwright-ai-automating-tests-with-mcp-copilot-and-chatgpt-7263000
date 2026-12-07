import { test, expect } from '../fixtures/pages';
import { createFreshBug, deleteFreshBug, type FreshBug } from './test-helpers';

test.describe('Edit Bug - save disabled for blank title', () => {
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

  test('should_disable_save_when_title_is_blank', async ({ boardPage, editBugModal }) => {
    // Arrange
    await boardPage.clickBugByTitle(freshBug.title);
    await expect(editBugModal.dialog).toBeVisible();

    // Act
    await editBugModal.titleInput.fill('');

    // Assert
    await expect(editBugModal.saveButton).toBeDisabled();
    await expect(await boardPage.getBugCellByTitle(freshBug.title)).toBeVisible();
    await editBugModal.cancel();
  });
});