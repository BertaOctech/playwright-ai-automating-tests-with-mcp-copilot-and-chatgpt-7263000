import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { BoardPage } from './pages/BoardPage';

test.describe('Seed tests', () => {
  test('login with first user from users.json', { tag: '@seed' }, async ({ page }) => {
    // Arrange
    const loginPage = new LoginPage(page);
    const boardPage = new BoardPage(page);

    // Act
    await loginPage.loginWithFirstUser();

    // Assert
    await expect(boardPage.logoutButton).toBeVisible();
  });
});
