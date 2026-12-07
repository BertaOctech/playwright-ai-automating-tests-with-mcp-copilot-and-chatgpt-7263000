import { test, expect } from '../fixtures/pages';

const bugData = [
  { title: 'Air-cooled engine stalls at dawn', severity: 'HIGH', owner: 'buggy', description: 'App crashes when submitting an empty password on login.' },
  { title: 'Engine warning lamp glows after startup', severity: 'MID', owner: 'buggy', description: 'User is not redirected to board after successful login.' },
  { title: 'Engine loses power along steep roads', severity: 'LOW', owner: 'buggy', description: 'No error message appears for invalid credentials.' },
  { title: 'Engine hesitates when accelerator is pressed', severity: 'MID', owner: 'buggy', description: 'Enter key does not submit the login form.' },
  { title: 'Brake lights flash after a sharp turn', severity: 'HIGH', owner: 'buggy', description: 'The bug board is empty even when bugs exist in the database.' },
  { title: 'Dashboard clock loses an hour overnight', severity: 'LOW', owner: 'buggy', description: 'The search input is not visible after resizing the window.' },
  { title: 'Passenger door refuses to latch', severity: 'MID', owner: 'buggy', description: 'The severity dropdown does not render in the create bug modal.' },
  { title: 'Window motor runs but glass stays halfway', severity: 'LOW', owner: 'buggy', description: 'The create bug modal stays open after clicking Cancel.' },
  { title: 'Radio resets when headlights activate', severity: 'LOW', owner: 'buggy', description: 'The logo image does not appear in the title bar.' },
  { title: 'Rear axle rattles across rough pavement', severity: 'MID', owner: 'buggy', description: 'Sorting order is lost when the page is refreshed.' },
];

test.describe('Search Bug', () => {
  let createdBugIds: number[] = [];

  test.beforeEach(async ({ page, request, loginPage, boardPage }) => {
    // Arrange - Login via UI
    await loginPage.goto();
    await loginPage.login('buggy', '1970beetle');

    // Create 10 bugs via API
    createdBugIds = [];
    for (const bug of bugData) {
      const response = await request.post('/api/bugs', { data: bug });
      const body = await response.json();
      createdBugIds.push(body.id);
    }

    // Reload so the board reflects the newly created bugs
    await page.reload();
  });

  test.afterEach(async ({ request }) => {
    for (const id of createdBugIds) {
      await request.delete(`/api/bugs/${id}`);
    }
    createdBugIds = [];
  });

  test('Search bugs by title on the board page', async ({ boardPage }) => {
    // Act & Assert - Search "a" → all 10 bugs visible
    await boardPage.searchByTitle('a');

    await expect(await boardPage.getBugCellByTitle('Air-cooled engine stalls at dawn')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Engine warning lamp glows after startup')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Engine loses power along steep roads')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Engine hesitates when accelerator is pressed')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Brake lights flash after a sharp turn')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Dashboard clock loses an hour overnight')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Passenger door refuses to latch')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Window motor runs but glass stays halfway')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Radio resets when headlights activate')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Rear axle rattles across rough pavement')).toBeVisible();

    // Clear → search "engine" → 4 engine bugs visible, 6 others not visible
    await boardPage.clearSearch();
    await boardPage.searchByTitle('engine');

    await expect(await boardPage.getBugCellByTitle('Air-cooled engine stalls at dawn')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Engine warning lamp glows after startup')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Engine loses power along steep roads')).toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Engine hesitates when accelerator is pressed')).toBeVisible();

    await expect(await boardPage.getBugCellByTitle('Brake lights flash after a sharp turn')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Dashboard clock loses an hour overnight')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Passenger door refuses to latch')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Window motor runs but glass stays halfway')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Radio resets when headlights activate')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Rear axle rattles across rough pavement')).not.toBeVisible();

    // Clear → search "xyzzy" → no-results message shown, no bug titles visible
    await boardPage.clearSearch();
    await boardPage.searchByTitle('xyzzy');

    await expect(await boardPage.getNoResultsMessage()).toBeVisible();

    await expect(await boardPage.getBugCellByTitle('Air-cooled engine stalls at dawn')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Engine warning lamp glows after startup')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Engine loses power along steep roads')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Engine hesitates when accelerator is pressed')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Brake lights flash after a sharp turn')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Dashboard clock loses an hour overnight')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Passenger door refuses to latch')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Window motor runs but glass stays halfway')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Radio resets when headlights activate')).not.toBeVisible();
    await expect(await boardPage.getBugCellByTitle('Rear axle rattles across rough pavement')).not.toBeVisible();
  });
});