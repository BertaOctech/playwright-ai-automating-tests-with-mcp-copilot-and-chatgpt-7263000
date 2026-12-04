import { test, expect } from '@playwright/test';
import { PlaywrightDocsPage } from './pages/PlaywrightDocsPage';

test('has title', async ({ page }) => {
  const playwrightDocsPage = new PlaywrightDocsPage(page);
  await playwrightDocsPage.goto();

  await expect(playwrightDocsPage.page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  const playwrightDocsPage = new PlaywrightDocsPage(page);
  await playwrightDocsPage.goto();

  await playwrightDocsPage.openGettingStarted();

  await expect(playwrightDocsPage.installationHeading).toBeVisible();
});
