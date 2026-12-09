import { test, expect } from '../fixtures/pages';
import type { SortableBugColumn } from '../pages/BoardPage';

type SortBug = {
  title: string;
  severity: 'high' | 'mid' | 'low';
  owner: string;
  description: string;
};

const sortableColumns: SortableBugColumn[] = ['ID', 'Severity', 'Title', 'Owner'];

function makeSortBugs(namespace: string): SortBug[] {
  return [
    { title: `${namespace} Delta`, severity: 'low', owner: `${namespace} Owner Delta`, description: 'Sort test bug' },
    { title: `${namespace} Alpha`, severity: 'high', owner: `${namespace} Owner Alpha`, description: 'Sort test bug' },
    { title: `${namespace} Charlie`, severity: 'mid', owner: `${namespace} Owner Charlie`, description: 'Sort test bug' },
    { title: `${namespace} Bravo`, severity: 'low', owner: `${namespace} Owner Bravo`, description: 'Sort test bug' },
  ];
}

function sortedValues(values: string[], direction: 'ascending' | 'descending'): string[] {
  const sorted = [...values].sort((left, right) => left.localeCompare(right, undefined, { numeric: true }));
  return direction === 'ascending' ? sorted : sorted.reverse();
}

function severityValues(direction: 'ascending' | 'descending'): string[] {
  const values = ['LOW', 'LOW', 'MID', 'HIGH'];
  return direction === 'ascending' ? values : values.reverse();
}

test.describe('Sort Board Columns', () => {

  let createdBugIds: number[] = [];
  let namespace = '';
  let sortBugs: SortBug[] = [];

  test.beforeEach(async ({ request, loginPage, boardPage }, testInfo) => {
		namespace = `sort-${testInfo.workerIndex}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    sortBugs = makeSortBugs(namespace);
    createdBugIds = [];

    await loginPage.loginWithFirstUser();

    for (const bug of sortBugs) {
      const response = await request.post('/api/bugs', { data: bug });
      expect(response.status()).toBe(201);
      const createdBug = (await response.json()) as { id: number };
      createdBugIds.push(createdBug.id);
    }

    await boardPage.goto();
    await boardPage.searchByTitle(namespace);
    await expect(boardPage.bugRows).toHaveCount(sortBugs.length);
  });

  test.afterEach(async ({ request }) => {
    await Promise.all(createdBugIds.map((id) => request.delete(`/api/bugs/${id}`)));
    createdBugIds = [];
  });

  test('loads with severity sorted descending by default', async ({ boardPage }) => {
    await expect(boardPage.getColumnHeader('Severity')).toHaveAttribute('aria-sort', 'descending');
    await expect(boardPage.getColumnHeader('ID')).not.toHaveAttribute('aria-sort');
    await expect(boardPage.getColumnHeader('Title')).not.toHaveAttribute('aria-sort');
    await expect(boardPage.getColumnHeader('Owner')).not.toHaveAttribute('aria-sort');
    expect(await boardPage.getBugColumnValues('Severity')).toEqual(severityValues('descending'));
  });

  test('sorts ID ascending when its header is clicked', async ({ boardPage }) => {
    await boardPage.sortBy('ID');

    await expect(boardPage.getColumnHeader('ID')).toHaveAttribute('aria-sort', 'ascending');
    await expect(boardPage.getColumnHeader('Severity')).not.toHaveAttribute('aria-sort');
    expect(await boardPage.getBugColumnValues('ID')).toEqual(sortedValues(createdBugIds.map(String), 'ascending'));
  });

  test('sorts severity ascending when its header is clicked', async ({ boardPage }) => {
    await boardPage.sortBy('Severity');

    await expect(boardPage.getColumnHeader('Severity')).toHaveAttribute('aria-sort', 'ascending');
    expect(await boardPage.getBugColumnValues('Severity')).toEqual(severityValues('ascending'));
  });

  test('sorts title ascending when its header is clicked', async ({ boardPage }) => {
    await boardPage.sortBy('Title');

    await expect(boardPage.getColumnHeader('Title')).toHaveAttribute('aria-sort', 'ascending');
    expect(await boardPage.getBugColumnValues('Title')).toEqual(
      sortedValues(sortBugs.map((bug) => bug.title), 'ascending')
    );
  });

  test('sorts owner ascending when its header is clicked', async ({ boardPage }) => {
    await boardPage.sortBy('Owner');

    await expect(boardPage.getColumnHeader('Owner')).toHaveAttribute('aria-sort', 'ascending');
    expect(await boardPage.getBugColumnValues('Owner')).toEqual(
      sortedValues(sortBugs.map((bug) => bug.owner), 'ascending')
    );
  });

  test('toggles title sorting to descending on the second click', async ({ boardPage }) => {
    await boardPage.sortBy('Title');
    await boardPage.sortBy('Title');

    await expect(boardPage.getColumnHeader('Title')).toHaveAttribute('aria-sort', 'descending');
    expect(await boardPage.getBugColumnValues('Title')).toEqual(
      sortedValues(sortBugs.map((bug) => bug.title), 'descending')
    );
  });

  test('toggles title sorting back to ascending on the third click', async ({ boardPage }) => {
    await boardPage.sortBy('Title');
    await boardPage.sortBy('Title');
    await boardPage.sortBy('Title');

    await expect(boardPage.getColumnHeader('Title')).toHaveAttribute('aria-sort', 'ascending');
    expect(await boardPage.getBugColumnValues('Title')).toEqual(
      sortedValues(sortBugs.map((bug) => bug.title), 'ascending')
    );
  });

  test('makes Severity active after sorting by Owner', async ({ boardPage }) => {
    await boardPage.sortBy('Owner');
    await boardPage.sortBy('Severity');

    await expect(boardPage.getColumnHeader('Severity')).toHaveAttribute('aria-sort', 'ascending');
    await expect(boardPage.getColumnHeader('Owner')).not.toHaveAttribute('aria-sort');
    expect(await boardPage.getBugColumnValues('Severity')).toEqual(severityValues('ascending'));
  });

  test('sorts severity in ascending then descending order', async ({ boardPage }) => {
    await boardPage.sortBy('Severity');
    await expect(boardPage.getColumnHeader('Severity')).toHaveAttribute('aria-sort', 'ascending');
    expect(await boardPage.getBugColumnValues('Severity')).toEqual(severityValues('ascending'));

    await boardPage.sortBy('Severity');
    await expect(boardPage.getColumnHeader('Severity')).toHaveAttribute('aria-sort', 'descending');
    expect(await boardPage.getBugColumnValues('Severity')).toEqual(severityValues('descending'));
  });

  test('shows only one active sort indicator after switching columns', async ({ boardPage }) => {
    await boardPage.sortBy('Title');
    await boardPage.sortBy('Owner');

    await expect(boardPage.getColumnHeader('Owner')).toHaveAttribute('aria-sort', 'ascending');
    for (const column of sortableColumns.filter((column) => column !== 'Owner')) {
      await expect(boardPage.getColumnHeader(column)).not.toHaveAttribute('aria-sort');
    }
  });

  test('sorting preserves every bug row exactly once', async ({ boardPage }) => {
    const originalIds = await boardPage.getBugColumnValues('ID');

    for (const column of sortableColumns) {
      await boardPage.sortBy(column);
      const visibleIds = await boardPage.getBugColumnValues('ID');
      expect([...visibleIds].sort((left, right) => Number(left) - Number(right))).toEqual(
        [...originalIds].sort((left, right) => Number(left) - Number(right))
      );
      expect(new Set(visibleIds).size).toBe(originalIds.length);
      await expect(boardPage.bugRows).toHaveCount(originalIds.length);
    }
  });
});

test.describe('Sort Board Columns with no bugs', () => {
  test('keeps an empty board empty and updates the sort indicator', async ({ page, loginPage, boardPage }) => {
    await page.route('**/api/bugs', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
    );
    await loginPage.loginWithFirstUser();
    await boardPage.goto();

    await expect(boardPage.bugsTable.getByRole('cell', { name: 'No bugs.', exact: true })).toBeVisible();
    await boardPage.sortBy('Title');

    await expect(boardPage.getColumnHeader('Title')).toHaveAttribute('aria-sort', 'ascending');
    await expect(boardPage.bugRows).toHaveCount(0);
    await expect(boardPage.bugsTable.getByRole('cell', { name: 'No bugs.', exact: true })).toBeVisible();
    await expect(page.getByRole('alert')).toHaveCount(0);
  });
});