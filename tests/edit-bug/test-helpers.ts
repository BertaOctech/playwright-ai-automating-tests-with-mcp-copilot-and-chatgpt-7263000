import { randomUUID } from 'node:crypto';
import { expect, type APIRequestContext, type Page } from '@playwright/test';
import { BoardPage } from '../pages/BoardPage';
import { CreateBugModal } from '../pages/CreateBugModal';

export interface FreshBug {
  id: number;
  title: string;
  updatedTitle: string;
}

export async function createFreshBug(
  page: Page,
  boardPage: BoardPage,
  createBugModal: CreateBugModal,
): Promise<FreshBug> {
  const suffix = randomUUID();
  const title = `edit-title-original-${suffix}`;

  await boardPage.clickNewBugButton();
  await createBugModal.fillBugForm({
    title,
    severity: 'mid',
    owner: 'tester',
    description: `Created for title-edit test ${suffix}`,
  });

  const createResponsePromise = page.waitForResponse((response) =>
    response.url().endsWith('/api/bugs') && response.request().method() === 'POST',
  );
  await createBugModal.submit();
  const createResponse = await createResponsePromise;
  expect(createResponse.status()).toBe(201);

  const createdBug = (await createResponse.json()) as { id: number };
  return {
    id: createdBug.id,
    title,
    updatedTitle: `edit-title-updated-${suffix}`,
  };
}

export async function deleteFreshBug(request: APIRequestContext, id: number) {
  const response = await request.delete(`/api/bugs/${id}`);
  expect([204, 404]).toContain(response.status());
}