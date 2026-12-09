# Sort Board Columns End-to-End Test Plan

## Overview

This suite validates sorting behavior on the BuggyBoard table, including expected results and outcomes that must not occur (wrong ordering, multiple active indicators, or changed/lost bugs).

## Suite: Sort Board Columns

### Seed
- `tests/seed.spec.ts`

### Test Data
- Sign in with a valid user and use independent test data for each scenario.
- Create bugs with distinct IDs, titles, and owners, and include at least one HIGH, MID, and LOW severity.
- Use titles and owner names with unambiguous alphabetical order so ascending and descending results can be asserted.
- Capture the bug IDs before sorting when verifying that sorting does not change the dataset.

## Positive Scenarios

#### 1. Board loads with default sort by severity descending
- Given the user is authenticated and bugs with HIGH, MID, and LOW severities exist.
- When the user opens `/board`.
- Verify bugs are listed in descending severity order: HIGH, then MID, then LOW.
- Verify the Severity column shows the descending sort indicator.
- Verify no other column shows a sort indicator.

#### 2. ID sorts ascending when its header is clicked
- Given the user is on a board with multiple bugs.
- When the user clicks the ID header once.
- Verify ID shows an ascending sort indicator and bugs are ordered by ID ascending.
- Verify no other column shows a sort indicator.

#### 3. Severity sorts ascending when its header is clicked
- Given the user is on a board with HIGH, MID, and LOW bugs.
- When the user clicks the Severity header once.
- Verify Severity shows an ascending sort indicator and bugs are ordered LOW, then MID, then HIGH.
- Verify no other column shows a sort indicator.

#### 4. Title sorts ascending when its header is clicked
- Given the user is on a board with distinct bug titles.
- When the user clicks the Title header once.
- Verify Title shows an ascending sort indicator and bugs are ordered by title ascending.
- Verify no other column shows a sort indicator.

#### 5. Owner sorts ascending when its header is clicked
- Given the user is on a board with distinct owner names.
- When the user clicks the Owner header once.
- Verify Owner shows an ascending sort indicator and bugs are ordered by owner ascending.
- Verify no other column shows a sort indicator.

#### 6. Clicking the active column toggles to descending
- Given the user has sorted Title in ascending order.
- When the user clicks the Title header again.
- Verify Title shows a descending sort indicator and bugs are ordered by title descending.

#### 7. Clicking the active column toggles back to ascending
- Given the user has sorted Title in descending order.
- When the user clicks the Title header again.
- Verify Title shows an ascending sort indicator and bugs are ordered by title ascending.

#### 8. Selecting another column makes it the active sort
- Given the user has sorted Owner and Owner shows a sort indicator.
- When the user clicks the Severity header.
- Verify Severity becomes the active sort and the bugs are ordered by severity ascending.
- Verify Owner no longer shows a sort indicator.

#### 9. Severity follows its defined order in both directions
- Click Severity once and verify LOW, then MID, then HIGH.
- Click Severity again and verify HIGH, then MID, then LOW.

## Negative Scenarios

#### 10. Sorting does not show multiple active indicators
- Given the user has sorted one column.
- When the user clicks a different column header.
- Verify the new column is the only one with a sort indicator; the previous column and all other columns show none.

#### 11. Sorting does not add, remove, or duplicate bugs
- Given the board contains multiple bugs and the visible bug IDs have been recorded.
- When the user sorts by ID, Severity, Title, and Owner in separate actions.
- Verify after each sort that the same IDs remain visible exactly once and the row count is unchanged.

#### 12. Sorting an empty board does not create rows or fail
- Given the user is authenticated and the database contains no bugs.
- When the user clicks a sortable column header.
- Verify the board remains empty, the selected header shows its ascending indicator, and no error is displayed.

## Notes
- Keep scenarios independent; do not rely on sort state left by another test.
- Use the page objects and fixtures under `tests/pages/` and `tests/fixtures/` for browser interactions and assertions.
- Assert the accessible sort state or the visible arrow icon associated with each header, depending on the implemented UI.
