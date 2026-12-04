# BuggyBoard: Use Specs as Context

When working on the **BuggyBoard** web app (bug tracker SUT for the Playwright course):

1. **Read the constitution** (`specs/constitution.md`) and the specs under `specs/` before implementing. Use at least:
   - `specs/product/vision.md` – what we're building
   - `specs/design/theme.md` – color theme and UI/UX design rules
   - `specs/engineering/tech-stack.md` – stack and constraints
   - `specs/engineering/coding-standards.md` – style and architecture
   - `specs/engineering/development-process.md` – spec-first, feature-by-feature, pause for review
   - `specs/engineering/test-automation-patterns.md` – authoritative project-wide Playwright test conventions and Page Object Model (POM)
2. **For a feature**, use the corresponding spec in `specs/features/` (e.g. `specs/features/01-login.md`).
3. **Update** `specs/PROGRESS.md` when a feature or step is completed.
4. **Pause for review** after each feature; do not start the next feature until the user directs.
5. **Ask the user** when a decision is unclear instead of assuming.
6. **Write atomic tests with page objects** – every test focuses on one behavior and uses a separate page object class for each app page/view, rather than long raw `page` call chains.
   - Tests should follow the Arrange-Act-Assert pattern.
   - Each test should be independent and not rely on the state left by previous tests.
   - Page objects belong under `tests/pages/`, with one class per file.
   - Follow Playwright's POM conventions documented at https://playwright.dev/docs/pom and the detailed rules in `specs/engineering/test-automation-patterns.md`.