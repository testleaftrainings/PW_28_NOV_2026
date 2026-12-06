# Playwright Inbuilt Locators and `playwright.config.ts` – Complete Theory Notes

## 1. Learning Objectives

After studying this document, learners should be able to:
- Explain what Playwright locators are and why they are used.
- Identify and use Playwright's built-in locator methods.
- Select suitable locators for common web elements.
- Handle multiple matching elements and strict mode violations.
- Explain the purpose and structure of `playwright.config.ts`.
- Configure test discovery, timeouts, retries, workers, reporters, browser projects, and common browser settings.

---

# Part A – Playwright Inbuilt Locators

## 2. What Is a Locator?

A **locator** is a mechanism for identifying a web element so that Playwright can interact with it. Examples include textboxes, buttons, links, checkboxes, headings, and images.

Common locator actions include:
- `click()` – clicks an element.
- `fill()` – enters text into an input.
- `check()` / `uncheck()` – selects or clears a checkbox or radio button.
- `selectOption()` – selects an option in a `<select>` element.
- `hover()` – moves the mouse over an element.
- `press()` – presses a keyboard key.

```typescript
// Import the Playwright Test function.
import { test } from "@playwright/test";

// Create a test case.
test("Locate and fill a textbox", async ({ page }) => {
    // Open the application.
    await page.goto("https://example.com");

    // Find the Email textbox by its role and accessible name, then enter text.
    await page.getByRole("textbox", { name: "Email" }).fill("learner@example.com");
});
```

## 3. Why Use Playwright Built-in Locators?

Built-in locators are generally preferred because they can reflect how users and assistive technologies identify elements. They are usually more readable and maintainable than selectors tightly coupled to the page's DOM structure.

The commonly used built-in locators are:

1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByText()`
5. `getByAltText()`
6. `getByTitle()`
7. `getByTestId()`

Choose the locator that best represents the element and the information available in the application. This is a guideline, not a rule that every test must follow in exactly this order.

## 4. `getByRole()`

### Purpose

Finds an element using its ARIA role and, optionally, its accessible name.

| Web element | Typical role |
|---|---|
| Button | `button` |
| Link | `link` |
| Text input | `textbox` |
| Checkbox | `checkbox` |
| Radio button | `radio` |
| Heading | `heading` |
| Image | `img` |
| Select dropdown | `combobox` |
| List | `list` |
| List item | `listitem` |

### Syntax

```typescript
page.getByRole("role", { name: "Accessible Name" });
```

### Examples

```typescript
// Find a button named Login and click it.
await page.getByRole("button", { name: "Login" }).click();

// Find a textbox named Username and enter a value.
await page.getByRole("textbox", { name: "Username" }).fill("DemoUser");

// Find a link named Home and click it.
await page.getByRole("link", { name: "Home" }).click();

// Find a checkbox named Remember me and select it.
await page.getByRole("checkbox", { name: "Remember me" }).check();

// Find a heading named Dashboard and verify that it is visible.
await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();

// Match the button whose accessible name is exactly Save.
await page.getByRole("button", { name: "Save", exact: true }).click();
```

### Important options

- `name`: accessible name of the element.
- `exact`: requests an exact accessible-name match.
- Other options are available for specific role queries; use the Playwright API documentation for the complete option set.

## 5. `getByLabel()`

### Purpose

Finds form controls through their associated label. It is useful for fields such as username, password, email, and phone number.

### Syntax

```typescript
page.getByLabel("Label Text");
```

### Example

```typescript
// Find the input associated with the Username label and enter a value.
await page.getByLabel("Username").fill("DemoUser");

// Find the input associated with the Password label and enter a value.
await page.getByLabel("Password").fill("Password123");
```

A label can be associated with a control using HTML label association, such as `<label for="email">`, or by wrapping the input control.

## 6. `getByPlaceholder()`

### Purpose

Finds an input element using its placeholder text. A placeholder is a hint displayed inside an input before the user enters a value.

### Syntax

```typescript
page.getByPlaceholder("Placeholder Text");
```

### Example

```typescript
// Find the input with the placeholder Enter your email and fill it.
await page.getByPlaceholder("Enter your email").fill("learner@example.com");

// Find the search field using its placeholder and enter a keyword.
await page.getByPlaceholder("Search products").fill("Laptop");
```

Use this locator when the application provides a meaningful placeholder.

## 7. `getByText()`

### Purpose

Finds elements by the text they contain. It is useful for visible text such as messages, menu items, labels, and headings.

### Syntax

```typescript
page.getByText("Visible Text");
```

### Example

```typescript
// Find the visible text Welcome and wait until it is available.
await page.getByText("Welcome").waitFor();

// Find the exact text Leads and click the matching element.
await page.getByText("Leads", { exact: true }).click();
```

By default, text matching can match a substring. Use `exact: true` when the full text should match. For example, this helps distinguish `Save` from `Save Changes`.

## 8. `getByAltText()`

### Purpose

Finds an image using its alternative text, usually provided by the HTML `alt` attribute.

### Example

```typescript
// Find the image whose alternative text is Company Logo.
await page.getByAltText("Company Logo").waitFor();

// Verify that the Company Logo image is visible.
await expect(page.getByAltText("Company Logo")).toBeVisible();
```

## 9. `getByTitle()`

### Purpose

Finds an element using its HTML `title` attribute.

### Example

```typescript
// Find the element whose title attribute is Help and click it.
await page.getByTitle("Help").click();
```

## 10. `getByTestId()`

### Purpose

Finds an element using a test ID attribute. By default, Playwright uses `data-testid`.

### HTML example

```html
<button data-testid="login-button">Login</button>
```

### Playwright example

```typescript
// Find the element using its data-testid value and click it.
await page.getByTestId("login-button").click();
```

### Configure a different test ID attribute

You can change the attribute used by `getByTestId()` in `playwright.config.ts`.

```typescript
// Import the Playwright configuration helper.
import { defineConfig } from "@playwright/test";

// Export the Playwright configuration.
export default defineConfig({
    // Configure shared browser settings.
    use: {
        // Use data-qa instead of the default data-testid attribute.
        testIdAttribute: "data-qa",
    },
});
```

With this configuration, `page.getByTestId("login-button")` looks for `data-qa="login-button"`.

## 11. Locator Chaining and Filtering

Locator chaining narrows a search to a particular section or parent locator. Filtering can help identify the correct component when a page contains repeated elements.

### Example HTML

```html
<div class="product-card">
    <h2>Headphones</h2>
    <button>Add to Cart</button>
</div>
```

### Playwright example

```typescript
// Locate the product card that contains the text Headphones.
const productCard = page.locator(".product-card").filter({ hasText: "Headphones" });

// Find the Add to Cart button inside that product card and click it.
await productCard.getByRole("button", { name: "Add to Cart" }).click();
```

## 12. Handling Multiple Matching Elements

A locator can match more than one element. Actions such as `click()` normally require a unique target. If multiple elements match, Playwright can report a **strict mode violation**.

### Useful locator methods

| Method | Purpose |
|---|---|
| `first()` | Selects the first matching element |
| `last()` | Selects the last matching element |
| `nth(index)` | Selects the element at a zero-based index |
| `count()` | Returns the number of matching elements |
| `all()` | Returns an array of locators for the elements matched at the time of the call |

### Example

```typescript
// Locate all buttons named Delete.
const deleteButtons = page.getByRole("button", { name: "Delete" });

// Count the matching buttons.
const count = await deleteButtons.count();

// Print the number of matching buttons.
console.log(count);

// Click the first matching Delete button.
await deleteButtons.first().click();
```

```typescript
// Locate all buttons named Edit.
const editButtons = page.getByRole("button", { name: "Edit" });

// Click the second matching button using zero-based index 1.
await editButtons.nth(1).click();
```

Use positional methods only when the position is meaningful and stable. A locator that uniquely identifies the intended element is usually preferable.

## 13. What Is a Strict Mode Violation?

A strict mode violation occurs when an operation that expects one element receives a locator matching multiple elements.

**Example situation:** A page contains three buttons named Delete. Calling `click()` on the locator for all Delete buttons does not tell Playwright which one should be clicked.

**Ways to resolve it:**
1. Improve the locator so that it uniquely identifies the intended element.
2. Scope the locator to a specific section or component.
3. Use `first()`, `last()`, or `nth()` only when the position is meaningful and reliable.

## 14. Locator vs ElementHandle

| Locator | ElementHandle |
|---|---|
| Recommended for most Playwright interactions | Lower-level reference to a particular DOM element |
| Re-resolves the element when an action is performed | Refers to a specific element instance |
| Works with locator auto-waiting and retryability | Does not provide the same locator retry model |
| Usually more resilient to DOM updates | Can become detached when the DOM changes |

For normal UI automation, prefer locators.

## 15. Practical Login Example

```typescript
// Import the Playwright Test function and assertion.
import { test, expect } from "@playwright/test";

// Define a login test.
test("Login using Playwright built-in locators", async ({ page }) => {
    // Navigate to the application login page.
    await page.goto("https://example.com/login");

    // Locate the username field by its label and enter the username.
    await page.getByLabel("Username").fill("DemoUser");

    // Locate the password field by its label and enter the password.
    await page.getByLabel("Password").fill("Password123");

    // Locate and click the Login button using its role and accessible name.
    await page.getByRole("button", { name: "Login" }).click();

    // Verify that the Dashboard heading is visible.
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});
```

Replace the example URL and credentials with values from your own test application. Do not commit real passwords to source control.

---

# Part B – `playwright.config.ts`

## 16. What Is `playwright.config.ts`?

`playwright.config.ts` is the central configuration file used by Playwright Test. It controls how tests are discovered and executed, which browsers or projects are used, how long tests can run, how retries and reporters work, and which shared browser settings are applied.

It is normally created in the root folder of a Playwright Test project.

## 17. Why Do We Need a Configuration File?

Instead of repeating common settings in every test, define them once in the configuration file.

Typical configuration areas include:
- Test folder and test file matching pattern.
- Test timeout and assertion timeout.
- Number of workers and parallel execution.
- Retry count.
- Reporter settings.
- Browser projects.
- Base URL.
- Headless or headed execution.
- Screenshot, video, and trace settings.
- Global setup and teardown.

## 18. Basic Configuration Structure

```typescript
// Import the configuration helper from Playwright Test.
import { defineConfig } from "@playwright/test";

// Export the configuration so Playwright Test can read it.
export default defineConfig({
    // Specify the folder containing test files.
    testDir: "./tests",

    // Match files ending with .spec.ts.
    testMatch: "**/*.spec.ts",

    // Configure shared browser settings.
    use: {
        // Run the browser without displaying its UI.
        headless: true,
    },
});
```

## 19. Important Configuration Properties

### 19.1 `testDir`

Specifies the directory where Playwright looks for test files.

```typescript
// Search for test files inside the tests folder.
testDir: "./tests",
```

### 19.2 `testMatch`

Specifies which file names Playwright should consider as test files.

```typescript
// Include files that end with .spec.ts.
testMatch: "**/*.spec.ts",
```

### 19.3 `testIgnore`

Excludes matching files from test discovery.

```typescript
// Ignore test files inside the archived folder.
testIgnore: "**/archived/**",
```

### 19.4 `timeout`

Sets the maximum time allowed for an individual test. The value is in milliseconds.

```typescript
// Allow each test to run for up to 30 seconds.
timeout: 30_000,
```

### 19.5 `expect`

Sets the default timeout for web-first assertions.

```typescript
// Configure web-first assertions to wait up to 5 seconds by default.
expect: {
    timeout: 5_000,
},
```

### 19.6 `retries`

Specifies how many times Playwright retries a failed test.

```typescript
// Retry a failed test once.
retries: 1,
```

Retries can help identify intermittent failures; they should not be used to hide genuine defects.

### 19.7 `workers`

Controls the number of parallel worker processes.

```typescript
// Run tests using two worker processes.
workers: 2,
```

The appropriate worker count depends on machine resources and application stability.

### 19.8 `fullyParallel`

Allows tests to run fully in parallel where supported by the project configuration.

```typescript
// Allow tests to run fully in parallel.
fullyParallel: true,
```

Parallel tests should be independent and should not compete over shared test data.

### 19.9 `reporter`

Specifies how test results are reported.

```typescript
// Generate a human-readable HTML report.
reporter: "html",
```

Multiple reporters can be configured:

```typescript
// Generate both a list report in the terminal and an HTML report.
reporter: [
    ["list"],
    ["html", { open: "never" }],
],
```

### 19.10 `baseURL`

Defines the common application URL.

```typescript
// Set the base URL for the application under test.
use: {
    baseURL: "https://example.com",
},
```

A test can then use a relative path:

```typescript
// Navigate to the root path using the configured baseURL.
await page.goto("/");
```

### 19.11 `headless`

Controls whether the browser UI is displayed.

```typescript
// Run tests without displaying the browser window.
use: {
    headless: true,
},
```

Set it to `false` to display the browser window. Headless mode is common in CI; headed mode is useful when observing local execution.

### 19.12 `screenshot`

Controls when screenshots are captured.

```typescript
// Capture a screenshot only when a test fails.
use: {
    screenshot: "only-on-failure",
},
```

Common values include `off`, `on`, and `only-on-failure`.

### 19.13 `video`

Controls video recording.

```typescript
// Retain videos only for failed tests.
use: {
    video: "retain-on-failure",
},
```

### 19.14 `trace`

Controls trace recording.

```typescript
// Record a trace on the first retry of a failed test.
use: {
    trace: "on-first-retry",
},
```

Trace files help investigate actions, snapshots, and failures.

### 19.15 `actionTimeout` and `navigationTimeout`

These settings control default time limits for actions and navigation.

```typescript
// Allow each action to wait up to 10 seconds by default.
use: {
    actionTimeout: 10_000,

    // Allow navigation to wait up to 20 seconds by default.
    navigationTimeout: 20_000,
},
```

A value of `0` means no timeout for these settings. Use finite timeouts appropriate to the application.

## 20. Browser Projects

Projects allow the same tests to run with different browsers or configurations.

```typescript
// Import the configuration helper and device profiles.
import { defineConfig, devices } from "@playwright/test";

// Export the multi-browser configuration.
export default defineConfig({
    // Define browser projects.
    projects: [
        {
            // Run tests in Chromium.
            name: "chromium",

            // Use the Desktop Chrome device profile.
            use: { ...devices["Desktop Chrome"] },
        },
        {
            // Run tests in Firefox.
            name: "firefox",

            // Use the Desktop Firefox device profile.
            use: { ...devices["Desktop Firefox"] },
        },
        {
            // Run tests in WebKit.
            name: "webkit",

            // Use the Desktop Safari device profile.
            use: { ...devices["Desktop Safari"] },
        },
    ],
});
```

A project can represent a browser, device profile, environment, or another distinct test configuration.

## 21. Complete Example Configuration

This is an illustrative learning configuration. Adjust folders, URLs, browser projects, and timeouts for the actual application.

```typescript
// Import the configuration helper and device profiles.
import { defineConfig, devices } from "@playwright/test";

// Export the Playwright Test configuration.
export default defineConfig({
    // Store test files inside the tests folder.
    testDir: "./tests",

    // Find test files ending with .spec.ts.
    testMatch: "**/*.spec.ts",

    // Allow independent tests to run in parallel.
    fullyParallel: true,

    // Retry failed tests once.
    retries: 1,

    // Use two parallel worker processes.
    workers: 2,

    // Set the maximum duration of an individual test to 30 seconds.
    timeout: 30_000,

    // Set the default web-first assertion timeout to 5 seconds.
    expect: {
        timeout: 5_000,
    },

    // Generate an HTML report after the test run.
    reporter: [["html", { open: "never" }]],

    // Configure settings shared by tests in this configuration.
    use: {
        // Set the base URL used by page.goto with relative paths.
        baseURL: "https://example.com",

        // Run browsers in headless mode.
        headless: true,

        // Capture screenshots only when tests fail.
        screenshot: "only-on-failure",

        // Retain videos for failed tests.
        video: "retain-on-failure",

        // Record a trace when a failed test is retried.
        trace: "on-first-retry",
    },

    // Run the tests in Chromium.
    projects: [
        {
            // Name this browser project Chromium.
            name: "chromium",

            // Apply the Desktop Chrome profile.
            use: { ...devices["Desktop Chrome"] },
        },
    ],
});
```

## 22. Common Playwright Commands

```bash
# Run all discovered tests.
npx playwright test

# Run a specific test file.
npx playwright test tests/login.spec.ts

# Run tests in headed mode.
npx playwright test --headed

# Run tests in the selected project.
npx playwright test --project=chromium

# Open the HTML report.
npx playwright show-report

# Open Playwright UI mode.
npx playwright test --ui
```

Command-line options can override some configuration settings for a particular run.

## 23. Configuration File vs Test File

| `playwright.config.ts` | Test file |
|---|---|
| Defines shared test-runner settings | Defines test scenarios and test steps |
| Configures projects and browsers | Uses fixtures such as `page` |
| Configures retries and workers | Performs actions and assertions |
| Configures reporters and artifacts | Verifies application behavior |
| Usually applies across the project | Usually covers a feature or scenario |

## 24. Common Beginner Mistakes

1. **Putting test steps in the config file:** Keep application actions and assertions in test files.
2. **Using an incorrect test folder or file pattern:** Check `testDir` and `testMatch` if Playwright reports no tests found.
3. **Assuming `headless: false` is the only way to see a browser:** The `--headed` command-line option can also be used.
4. **Using long fixed waits:** Prefer locator auto-waiting and web-first assertions instead of `waitForTimeout()`.
5. **Using too many workers:** Parallel execution can overload the application or cause shared test data conflicts.
6. **Using retries to conceal defects:** Investigate repeated failures and flaky tests.
7. **Hardcoding secrets:** Use environment variables or a secure secret store for credentials and tokens.
8. **Placing browser settings at the wrong level:** Many browser settings belong inside the `use` section.

## 25. Quick Revision

### Built-in locator summary

| Locator | Finds elements using |
|---|---|
| `getByRole()` | ARIA role and accessible name |
| `getByLabel()` | Associated label |
| `getByPlaceholder()` | Placeholder text |
| `getByText()` | Text content |
| `getByAltText()` | Image alternative text |
| `getByTitle()` | `title` attribute |
| `getByTestId()` | Configured test ID attribute |

### Configuration summary

| Property | Purpose |
|---|---|
| `testDir` | Test folder |
| `testMatch` | Test file pattern |
| `testIgnore` | Files to exclude |
| `timeout` | Maximum test duration |
| `expect.timeout` | Default web-first assertion timeout |
| `retries` | Retry failed tests |
| `workers` | Parallel worker count |
| `fullyParallel` | Full parallel execution |
| `reporter` | Test result reporting |
| `use.baseURL` | Common application URL |
| `use.headless` | Browser UI visibility |
| `use.screenshot` | Screenshot policy |
| `use.video` | Video recording policy |
| `use.trace` | Trace recording policy |
| `projects` | Browser/device/environment configurations |

## 26. Practice Activities

1. Open a sample login page and locate the username field using `getByLabel()`.
2. Locate a Login button using `getByRole()`.
3. Locate a search field using `getByPlaceholder()`.
4. Find a success message using `getByText()`.
5. Locate an image using `getByAltText()`.
6. Add a `data-testid` attribute to a button and locate it using `getByTestId()`.
7. Create multiple matching buttons and demonstrate `count()`, `first()`, and `nth()`.
8. Configure `baseURL` and navigate using `page.goto("/")`.
9. Configure `headless`, `retries`, `workers`, and an HTML reporter.
10. Create Chromium and Firefox projects and run the same test in both.

## 27. Key Interview Takeaways

- A locator identifies an element and supports Playwright's auto-waiting and retry behavior.
- `getByRole()` uses role and accessible name; it is often a strong first choice.
- `getByLabel()` is useful for labelled form controls.
- `getByTestId()` uses `data-testid` by default, but the attribute is configurable.
- A strict mode violation usually means an action locator matched multiple elements.
- `playwright.config.ts` centralizes Playwright Test configuration.
- `timeout` controls test duration; `expect.timeout` controls web-first assertion waiting.
- `retries` and `workers` control retry and parallel execution behavior.
- `projects` let the same test suite run across browsers or other configurations.
- `baseURL` avoids repeating the application host in every `page.goto()` call.
