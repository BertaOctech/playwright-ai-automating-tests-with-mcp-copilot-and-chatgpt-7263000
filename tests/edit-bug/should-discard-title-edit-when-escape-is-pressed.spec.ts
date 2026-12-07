import { test, expect } from '../fixtures/pages';
import { createFreshBug, deleteFreshBug, type FreshBug } from './test-helpers';

test.describe('Edit Bug - close title edit with Escape', () => {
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

  test('should_discard_title_edit_when_escape_is_pressed', async ({ boardPage, editBugModal }) => {
    // Arrange
    await boardPage.clickBugByTitle(freshBug.title);
    await expect(editBugModal.dialog).toBeVisible();

    // Act
    await editBugModal.titleInput.fill(freshBug.updatedTitle);
    await editBugModal.pressEscape();

    // Assert
    await expect(editBugModal.dialog).toBeHidden();
    await expect(await boardPage.getBugCellByTitle(freshBug.title)).toBeVisible();
    await expect(await boardPage.getBugCellByTitle(freshBug.updatedTitle)).toHaveCount(0);
  });
});