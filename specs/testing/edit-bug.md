# Edit Bug Title — Test Plan

## Overview

Purpose: Validate that a user can change a bug's title and that saving or abandoning a title edit has the expected result.

Scope: End-to-end Playwright tests for editing the title field in the BuggyBoard edit-bug modal.

Preconditions:
- The application under test is running and reachable in the environment used by Playwright.
- A test account exists (use the test user in `users.json`).

Test conventions:
- Tests follow Arrange — Act — Assert pattern.
- Every test creates its own fresh bug during setup before opening the edit modal.
- Tests are atomic and independent; do not rely on records created by another test.
- Use page objects for login, board interactions, and bug creation/editing.

## Test Cases

1) Save an edited bug title

- Test name: should_update_bug_title
- Purpose: Verify that saving a changed title persists it and updates the board.
- Preconditions (Arrange):
  - Start a fresh browser context and log in using a test user.
  - Create a fresh bug via the UI with a unique title such as `edit-title-original-{uuid}`, plus valid severity, owner, and description.
  - Verify the newly created bug is visible on the board before editing.
- Steps (Act):
  1. Open the fresh bug from its board row.
  2. Replace the Title field with a unique value such as `edit-title-updated-{uuid}`.
  3. Click Save.
- Assertions (Assert):
  - The edit modal closes after saving.
  - The board displays the updated title and no longer displays the original title.
  - Reopen the bug and verify the Title field retains the updated value.
- Cleanup: Delete the created bug by its captured ID, including when its title has changed.

2) Cancel a title edit with Cancel

- Test name: should_discard_title_edit_when_cancelled
- Purpose: Verify Cancel closes the modal without saving the changed title.
- Preconditions (Arrange):
  - Start a fresh browser context, log in, and create a fresh bug with a unique title and valid remaining fields.
  - Verify the bug is visible on the board before editing.
- Steps (Act):
  1. Open the fresh bug and change its Title field to a different unique value.
  2. Click Cancel.
- Assertions (Assert):
  - The edit modal closes.
  - The original title remains visible on the board; the unsaved title is absent.
- Cleanup: Delete the fresh bug by its captured ID.

3) Cancel a title edit with the close button

- Test name: should_discard_title_edit_when_closed_with_x
- Purpose: Verify the modal close button discards an unsaved title change.
- Preconditions (Arrange):
  - Start a fresh browser context, log in, and create a fresh bug with a unique title and valid remaining fields.
  - Verify the bug is visible on the board before editing.
- Steps (Act):
  1. Open the fresh bug and change its Title field.
  2. Click the modal button with accessible name `Close`.
- Assertions (Assert):
  - The edit modal closes.
  - The original title remains visible; the unsaved title is absent.
- Cleanup: Delete the fresh bug by its captured ID.

4) Cancel a title edit with Escape

- Test name: should_discard_title_edit_when_escape_is_pressed
- Purpose: Verify Escape closes the modal without persisting the title change.
- Preconditions (Arrange):
  - Start a fresh browser context, log in, and create a fresh bug with a unique title and valid remaining fields.
  - Verify the bug is visible on the board before editing.
- Steps (Act):
  1. Open the fresh bug and change its Title field.
  2. Press Escape.
- Assertions (Assert):
  - The edit modal closes.
  - The original title remains visible; the unsaved title is absent.
- Cleanup: Delete the fresh bug by its captured ID.

5) Preserve a title edit when the backdrop is clicked

- Test name: should_keep_title_edit_open_after_backdrop_click
- Purpose: Verify clicking outside the edit modal does not close it or discard the typed title.
- Preconditions (Arrange):
  - Start a fresh browser context, log in, and create a fresh bug with a unique title and valid remaining fields.
  - Verify the bug is visible on the board before editing.
- Steps (Act):
  1. Open the fresh bug and change its Title field to a unique value.
  2. Click the dimmed backdrop outside the modal.
- Assertions (Assert):
  - The modal remains open.
  - The Title field still contains the unsaved value.
  - The board still shows the original title until Save is clicked.
- Cleanup: Cancel the edit, then delete the fresh bug by its captured ID.

6) Keep Save disabled when the title has not changed

- Test name: should_disable_save_when_title_is_unchanged
- Purpose: Verify opening a bug without editing its title does not enable Save.
- Preconditions (Arrange):
  - Start a fresh browser context, log in, and create a fresh bug with a unique title and valid remaining fields.
  - Verify the bug is visible on the board before editing.
- Steps (Act):
  1. Open the fresh bug and do not change any field.
- Assertions (Assert):
  - Save is disabled.
  - The modal remains open and the title is unchanged.
- Cleanup: Cancel the edit and delete the fresh bug by its captured ID.

7) Keep Save disabled when the title is blank

- Test name: should_disable_save_when_title_is_blank
- Purpose: Verify a blank title cannot be saved.
- Preconditions (Arrange):
  - Start a fresh browser context, log in, and create a fresh bug with a unique title and valid remaining fields.
  - Verify the bug is visible on the board before editing.
- Steps (Act):
  1. Open the fresh bug and clear the Title field.
- Assertions (Assert):
  - Save is disabled while Title is blank.
  - The modal remains open and the persisted original title remains unchanged on the board.
- Cleanup: Cancel the edit and delete the fresh bug by its captured ID.

## Test Implementation Notes

- Create every scenario's bug as part of that test's own setup, preferably through the Create Bug UI. API setup is acceptable if needed, but assert the created bug is visible before opening it for editing.
- Generate unique original and updated titles with a UUID or timestamp to prevent collisions.
- Capture the created bug ID during setup so cleanup still targets the same record after its title changes.
- Use `getByRole`, `getByLabel`, and other semantic locators through the existing page objects. The edit dialog exposes fields labeled `Title`, `ID`, `Severity`, `State`, `Owner`, and `Description`; its close button is named `Close`.
- Keep each test independent. Create one new bug per test; do not share a test record between scenarios.
- Use `beforeEach` for login and fresh-bug creation and `afterEach` for deleting that test's bug by ID, even if an assertion fails.

## Playwright CLI / Run Commands

Run the focused tests with:

```bash
npx playwright test tests/edit-bug --project=chromium
```

Suggested test files:

- `tests/edit-bug/should-update-bug-title.spec.ts`
- `tests/edit-bug/should-discard-title-edit-when-cancelled.spec.ts`
- `tests/edit-bug/should-discard-title-edit-when-closed-with-x.spec.ts`
- `tests/edit-bug/should-discard-title-edit-when-escape-is-pressed.spec.ts`
- `tests/edit-bug/should-keep-title-edit-open-after-backdrop-click.spec.ts`
- `tests/edit-bug/should-disable-save-when-title-is-unchanged.spec.ts`
- `tests/edit-bug/should-disable-save-when-title-is-blank.spec.ts`

---