# Playwright Inbuilt Locators and `playwright.config.ts` – Interview Questions and Answers

## 1. Topics Covered

This document contains interview preparation material for:
1. Playwright built-in locators.
2. The `playwright.config.ts` configuration file.

It includes short theory notes, basic questions, scenario-based questions, practical coding questions, and quick revision tables.

---

# Part A – Playwright Inbuilt Locators

## 2. Short Theory

A **locator** identifies a web element so that Playwright can interact with it or verify its state. Examples include buttons, textboxes, links, checkboxes, headings, and images.

Common built-in locators:
- `getByRole()`
- `getByLabel()`
- `getByPlaceholder()`
- `getByText()`
- `getByAltText()`
- `getByTitle()`
- `getByTestId()`

Playwright locators support auto-waiting and retryability for many actions and assertions. Prefer locators that describe the element in a meaningful, user-facing way.

## 3. Basic Interview Questions and Answers

### Q1. What is a locator in Playwright?

**Answer:** A locator is a mechanism to find a web element and perform actions or assertions on it. For example, `page.getByRole("button", { name: "Login" })` identifies a Login button.

### Q2. What are Playwright's built-in locators?

**Answer:** The commonly used built-in locators are `getByRole()`, `getByLabel()`, `getByPlaceholder()`, `getByText()`, `getByAltText()`, `getByTitle()`, and `getByTestId()`.

### Q3. What is `getByRole()`?

**Answer:** It locates an element using its ARIA role and optionally its accessible name.

```typescript
// Locate the Login button using its role and accessible name.
await page.getByRole("button", { name: "Login" }).click();
```

### Q4. What is the difference between `getByRole()` and `getByText()`?

**Answer:**
- `getByRole()` identifies an element using its semantic role and accessible name.
- `getByText()` identifies an element using the text it contains.

Use `getByRole()` when the element's role is meaningful and available. Use `getByText()` when visible text is the best identifying information.

### Q5. What is `getByLabel()`?

**Answer:** It locates a form control through its associated label. It is useful for username, password, email, and other labelled input fields.

```typescript
// Locate the input associated with the Username label.
await page.getByLabel("Username").fill("DemoUser");
```

### Q6. What is `getByPlaceholder()`?

**Answer:** It locates an input using its placeholder text.

```typescript
// Locate the search input using its placeholder.
await page.getByPlaceholder("Search products").fill("Laptop");
```

### Q7. What is `getByText()`?

**Answer:** It locates an element using the text it contains.

```typescript
// Locate the exact text Leads and click it.
await page.getByText("Leads", { exact: true }).click();
```

### Q8. What is the purpose of `exact: true`?

**Answer:** It requests an exact text or accessible-name match instead of allowing a substring match. For example, it helps distinguish `Save` from `Save Changes`.

### Q9. What is `getByAltText()`?

**Answer:** It locates an image using its alternative text.

```typescript
// Locate an image whose alt text is Company Logo.
await page.getByAltText("Company Logo").waitFor();
```

### Q10. What is `getByTitle()`?

**Answer:** It locates an element using its HTML `title` attribute.

```typescript
// Locate the element with the title Help.
await page.getByTitle("Help").click();
```

### Q11. What is `getByTestId()`?

**Answer:** It locates an element using a test ID attribute. By default, Playwright uses `data-testid`.

HTML:
```html
<button data-testid="submit-button">Submit</button>
```

Playwright:
```typescript
// Locate the Submit button using its test ID.
await page.getByTestId("submit-button").click();
```

### Q12. Can we change the default test ID attribute?

**Answer:** Yes. Configure `testIdAttribute` in the `use` section of `playwright.config.ts`.

```typescript
// Import the configuration helper.
import { defineConfig } from "@playwright/test";

// Export the Playwright configuration.
export default defineConfig({
    // Configure the test ID attribute.
    use: {
        // Use data-qa instead of data-testid.
        testIdAttribute: "data-qa",
    },
});
```

### Q13. What is locator chaining?

**Answer:** Locator chaining narrows a search to a particular parent or section of the page. It helps identify an element within a specific component.

```typescript
// Locate the product card that contains the text Headphones.
const productCard = page.locator(".product-card").filter({ hasText: "Headphones" });

// Locate the Add to Cart button inside that product card and click it.
await productCard.getByRole("button", { name: "Add to Cart" }).click();
```

### Q14. What is a strict mode violation?

**Answer:** It occurs when an operation that expects one element receives a locator matching multiple elements. For example, if three buttons have the name Delete, calling `click()` on that locator can cause a strict mode violation.

**How can you handle it?**
- Improve the locator so it uniquely identifies the intended element.
- Scope the locator to the relevant section.
- Use `first()`, `last()`, or `nth()` if the position is meaningful and stable.

### Q15. What is the difference between `first()`, `last()`, and `nth()`?

**Answer:**

| Method | Purpose |
|---|---|
| `first()` | Selects the first matching element |
| `last()` | Selects the last matching element |
| `nth(index)` | Selects the match at a zero-based index |

```typescript
// Locate all buttons named Edit.
const editButtons = page.getByRole("button", { name: "Edit" });

// Click the first matching button.
await editButtons.first().click();

// Click the second matching button using index 1.
await editButtons.nth(1).click();
```

### Q16. What is the purpose of `count()`?

**Answer:** It returns the number of elements matched by a locator.

```typescript
// Locate all Delete buttons.
const deleteButtons = page.getByRole("button", { name: "Delete" });

// Get the number of matching Delete buttons.
const count = await deleteButtons.count();

// Print the number of matching buttons.
console.log(count);
```

### Q17. What is the purpose of `all()`?

**Answer:** It returns an array of locators for the elements matched at the time the method is called. It does not wait for elements to appear, so make sure the page is in the expected state before using it.

### Q18. What is the difference between a Locator and an ElementHandle?

**Answer:** A Locator is the recommended abstraction for most interactions. It re-resolves the element when an action is performed and works with Playwright's auto-waiting and retry behavior. An ElementHandle is a lower-level reference to a particular DOM element and can become detached if the DOM changes.

---

## 4. Scenario-Based Locator Questions

### Q19. A page has two buttons named Submit. How will you click the button inside the Registration section?

**Answer:** Scope the button locator to the Registration section. The exact parent locator depends on the page structure.

```typescript
// Locate the Registration section using its visible text.
const registrationSection = page.locator("section").filter({ hasText: "Registration" });

// Find and click the Submit button inside the Registration section.
await registrationSection.getByRole("button", { name: "Submit" }).click();
```

### Q20. A textbox has no visible label but has a placeholder `Enter Email`. Which locator will you use?

**Answer:** Use `getByPlaceholder()`.

```typescript
// Locate the email field using its placeholder and enter an email address.
await page.getByPlaceholder("Enter Email").fill("learner@example.com");
```

### Q21. The application has a Login button. Which locator would you prefer?

**Answer:** Prefer `getByRole("button", { name: "Login" })` when the button has the expected accessible role and name.

### Q22. The page contains `Save` and `Save Changes`. How can you locate only `Save`?

**Answer:** Use exact matching.

```typescript
// Locate only the button whose accessible name is exactly Save.
await page.getByRole("button", { name: "Save", exact: true }).click();
```

### Q23. A page contains five Edit buttons. How will you click the fourth one?

**Answer:** Use `nth(3)` because the index starts from zero. Use this only if the fourth position is the intended and stable target.

```typescript
// Locate all Edit buttons.
const editButtons = page.getByRole("button", { name: "Edit" });

// Click the fourth matching button using zero-based index 3.
await editButtons.nth(3).click();
```

### Q24. The application team provides `data-qa="login"`. How will you use it?

**Answer:** Configure `testIdAttribute: "data-qa"` in `playwright.config.ts`, then use `getByTestId("login")`.

### Q25. An image has `alt="Company Logo"`. Which locator should you use?

**Answer:** Use `getByAltText("Company Logo")`.

### Q26. A test fails because the locator matches multiple elements. What will you do?

**Answer:** Inspect the matching elements and improve the locator. Prefer a unique accessible name or scope it to the relevant component. Use positional methods only when the position is meaningful.

---

## 5. Practical Coding Questions

### Q27. Write a script to enter a username and password and click Login using built-in locators.

```typescript
// Import the Playwright Test function.
import { test } from "@playwright/test";

// Create a login test.
test("Login using built-in locators", async ({ page }) => {
    // Open the login page.
    await page.goto("https://example.com/login");

    // Enter the username using its label.
    await page.getByLabel("Username").fill("DemoUser");

    // Enter the password using its label.
    await page.getByLabel("Password").fill("Password123");

    // Click the Login button using its role and accessible name.
    await page.getByRole("button", { name: "Login" }).click();
});
```

### Q28. Write a script to search for a product using a placeholder locator.

```typescript
// Import the Playwright Test function.
import { test } from "@playwright/test";

// Create a product search test.
test("Search for a product", async ({ page }) => {
    // Open the application.
    await page.goto("https://example.com");

    // Enter the product name in the search field.
    await page.getByPlaceholder("Search products").fill("Laptop");

    // Click the Search button.
    await page.getByRole("button", { name: "Search" }).click();
});
```

### Q29. Write a script to verify that a Dashboard heading is visible.

```typescript
// Import the Playwright Test function and expect assertion.
import { test, expect } from "@playwright/test";

// Create a test to verify the Dashboard heading.
test("Verify Dashboard heading", async ({ page }) => {
    // Open the application.
    await page.goto("https://example.com");

    // Verify that the Dashboard heading is visible.
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});
```

---

# Part B – `playwright.config.ts`

## 6. Short Theory

`playwright.config.ts` is the central configuration file for Playwright Test. It controls test discovery, browser projects, execution settings, timeouts, retries, reporters, and shared browser options.

It helps avoid repeating common settings in every test file.

## 7. Basic Interview Questions and Answers

### Q30. What is the purpose of `playwright.config.ts`?

**Answer:** It defines common settings for the Playwright Test project, such as the test directory, timeouts, retries, workers, reporters, browser projects, and browser options.

### Q31. What is `defineConfig()`?

**Answer:** `defineConfig()` is a helper imported from `@playwright/test`. It is used to define the Playwright Test configuration with TypeScript support.

### Q32. What is `testDir`?

**Answer:** It specifies the directory where Playwright looks for test files.

```typescript
// Configure the tests folder as the test directory.
testDir: "./tests",
```

### Q33. What is `testMatch`?

**Answer:** It specifies which file names Playwright should identify as test files.

```typescript
// Match files ending with .spec.ts.
testMatch: "**/*.spec.ts",
```

### Q34. What is `testIgnore`?

**Answer:** It excludes matching files or folders from test discovery.

### Q35. What is `timeout`?

**Answer:** It defines the maximum duration allowed for an individual test. The value is in milliseconds.

```typescript
// Set the maximum test duration to 30 seconds.
timeout: 30_000,
```

### Q36. What is the difference between `timeout` and `expect.timeout`?

**Answer:**
- `timeout` controls the maximum duration of the test.
- `expect.timeout` controls how long web-first assertions wait for their expected condition.

### Q37. What is `retries`?

**Answer:** It defines how many times Playwright retries a failed test.

```typescript
// Retry a failed test once.
retries: 1,
```

### Q38. What is `workers`?

**Answer:** It controls how many worker processes Playwright uses to run tests in parallel.

```typescript
// Run tests using two workers.
workers: 2,
```

### Q39. What is `fullyParallel`?

**Answer:** It enables full parallel execution of tests where supported. Tests should be independent to avoid conflicts.

### Q40. What is a reporter?

**Answer:** A reporter displays or stores test execution results. Examples include `list`, `line`, `dot`, and `html`.

```typescript
// Generate an HTML report without opening it automatically.
reporter: [["html", { open: "never" }]],
```

### Q41. What is `baseURL`?

**Answer:** It defines a common application URL. Tests can navigate using relative paths.

```typescript
// Configure the common application URL.
use: {
    baseURL: "https://example.com",
},
```

```typescript
// Navigate to the root path using the configured baseURL.
await page.goto("/");
```

### Q42. What is the purpose of `headless`?

**Answer:** It controls whether the browser runs with its graphical interface hidden or visible.
- `true`: browser runs without displaying its UI.
- `false`: browser UI is displayed.

### Q43. How can you run a test in headed mode?

**Answer:** Set `headless: false` in the `use` section or run `npx playwright test --headed`.

### Q44. What is the purpose of `screenshot`?

**Answer:** It controls when screenshots are captured. For example, `only-on-failure` captures screenshots for failed tests.

### Q45. What is the purpose of `video`?

**Answer:** It controls video recording for test execution. `retain-on-failure` retains videos for failed tests.

### Q46. What is the purpose of `trace`?

**Answer:** It controls trace recording. Traces help investigate test execution, actions, and failures. A common setting is `on-first-retry`.

### Q47. What are Playwright projects?

**Answer:** Projects are named configurations that allow the same test suite to run under different browsers, devices, environments, or settings.

### Q48. How do you configure Chromium, Firefox, and WebKit?

**Answer:** Define separate entries in the `projects` array, with a unique project name and the appropriate device or browser settings.

### Q49. What is the difference between a configuration file and a test file?

**Answer:**

| Configuration file | Test file |
|---|---|
| Defines shared execution settings | Defines test scenarios |
| Configures browser projects | Uses fixtures such as `page` |
| Defines retries and workers | Performs UI actions |
| Defines reporters | Contains assertions |
| Applies across the project | Covers a feature or scenario |

---

## 8. Scenario-Based Configuration Questions

### Q50. You want to run the tests in the browser UI. What change will you make?

**Answer:** Set `headless: false` inside the `use` section, or run the command with `--headed`.

### Q51. A test should be retried twice after failure. What will you configure?

**Answer:** Set `retries: 2`.

### Q52. You want to run tests using four workers. What will you configure?

**Answer:** Set `workers: 4`. Ensure the machine and application can handle the parallel load.

### Q53. You want an HTML report after execution. What will you configure?

**Answer:** Set the reporter to HTML, for example `reporter: "html"` or `reporter: [["html", { open: "never" }]]`.

### Q54. You want to capture screenshots only when a test fails. What will you configure?

**Answer:** Set `use.screenshot` to `"only-on-failure"`.

### Q55. You want to retain videos for failed tests. What will you configure?

**Answer:** Set `use.video` to `"retain-on-failure"`.

### Q56. You want to record a trace when a test is retried. What will you configure?

**Answer:** Set `use.trace` to `"on-first-retry"`.

### Q57. You do not want to repeat the application URL in every test. What will you do?

**Answer:** Configure `use.baseURL` and use relative paths with `page.goto()`.

### Q58. Playwright reports that no tests were found. Which configuration settings should you inspect?

**Answer:** Check `testDir`, `testMatch`, and `testIgnore`. Also confirm that test files exist in the expected folder and match the configured pattern.

### Q59. The same test must run in Chromium and Firefox. What should you use?

**Answer:** Configure separate browser projects in the `projects` array.

### Q60. Tests pass individually but fail when executed in parallel. What could be the reason?

**Answer:** Tests may share accounts, records, files, or other test data. Parallel workers can interfere with shared state. Make tests independent or isolate their test data.

### Q61. Why should retries not be used as a permanent solution for flaky tests?

**Answer:** Retries can make a report appear more stable without fixing the underlying problem. Investigate timing issues, shared state, environment instability, and application defects.

---

## 9. Practical Configuration Questions

### Q62. Write a basic `playwright.config.ts` file with a test directory, timeout, retries, and HTML reporter.

```typescript
// Import the configuration helper.
import { defineConfig } from "@playwright/test";

// Export the Playwright Test configuration.
export default defineConfig({
    // Set the folder containing test files.
    testDir: "./tests",

    // Set the maximum test duration to 30 seconds.
    timeout: 30_000,

    // Retry failed tests once.
    retries: 1,

    // Generate an HTML report.
    reporter: [["html", { open: "never" }]],
});
```

### Q63. Configure Playwright to run in headed mode.

```typescript
// Import the configuration helper.
import { defineConfig } from "@playwright/test";

// Export the Playwright configuration.
export default defineConfig({
    // Configure shared browser settings.
    use: {
        // Display the browser UI during execution.
        headless: false,
    },
});
```

### Q64. Configure a base URL and screenshot-on-failure.

```typescript
// Import the configuration helper.
import { defineConfig } from "@playwright/test";

// Export the Playwright configuration.
export default defineConfig({
    // Configure shared browser settings.
    use: {
        // Set the application base URL.
        baseURL: "https://example.com",

        // Capture screenshots only for failed tests.
        screenshot: "only-on-failure",
    },
});
```

### Q65. Configure Chromium and Firefox projects.

```typescript
// Import the configuration helper and device profiles.
import { defineConfig, devices } from "@playwright/test";

// Export the browser project configuration.
export default defineConfig({
    // Define the browser projects.
    projects: [
        {
            // Name the first project Chromium.
            name: "chromium",

            // Apply the Desktop Chrome profile.
            use: { ...devices["Desktop Chrome"] },
        },
        {
            // Name the second project Firefox.
            name: "firefox",

            // Apply the Desktop Firefox profile.
            use: { ...devices["Desktop Firefox"] },
        },
    ],
});
```

---

## 10. Output-Based and Conceptual Questions

### Q66. What does `timeout: 30000` mean?

**Answer:** It sets the test timeout to 30 seconds because the value is in milliseconds.

### Q67. What does `retries: 2` mean?

**Answer:** A failed test can be retried up to two times.

### Q68. What does `workers: 1` mean?

**Answer:** Playwright uses one worker process for test execution. This limits worker-level parallel execution.

### Q69. What does `headless: true` mean?

**Answer:** The browser runs without displaying its graphical UI.

### Q70. What does `testIdAttribute: "data-qa"` change?

**Answer:** It changes the attribute used by `getByTestId()` from the default `data-testid` to `data-qa`.

### Q71. What is the difference between `page.getByRole()` and `page.locator()`?

**Answer:** `getByRole()` is a built-in user-facing locator based on semantic role and accessible name. `locator()` accepts selector strategies such as CSS and XPath and can also be used to scope and filter elements.

---

## 11. Quick Revision Tables

### Built-in locators

| Locator | Purpose |
|---|---|
| `getByRole()` | Role and accessible name |
| `getByLabel()` | Associated label |
| `getByPlaceholder()` | Placeholder |
| `getByText()` | Text content |
| `getByAltText()` | Image alternative text |
| `getByTitle()` | Title attribute |
| `getByTestId()` | Test ID attribute |

### Configuration properties

| Property | Purpose |
|---|---|
| `testDir` | Test folder |
| `testMatch` | Test file matching pattern |
| `testIgnore` | Exclude files |
| `timeout` | Maximum test duration |
| `expect.timeout` | Assertion wait duration |
| `retries` | Retry failed tests |
| `workers` | Worker count |
| `fullyParallel` | Full parallel execution |
| `reporter` | Report format |
| `use.baseURL` | Common application URL |
| `use.headless` | Browser visibility |
| `use.screenshot` | Screenshot capture policy |
| `use.video` | Video recording policy |
| `use.trace` | Trace recording policy |
| `projects` | Browser/device/environment configurations |

## 12. Practice Assignments

1. Create a login test using `getByRole()` and `getByLabel()`.
2. Search for a product using `getByPlaceholder()`.
3. Verify a success message using `getByText()`.
4. Locate a company logo using `getByAltText()`.
5. Add and use a `data-testid` attribute.
6. Demonstrate a strict mode violation with duplicate buttons, then fix it using a unique locator.
7. Use `count()`, `first()`, `last()`, and `nth()` on matching elements.
8. Configure `baseURL` and navigate using a relative URL.
9. Configure headed execution, retries, workers, and an HTML reporter.
10. Run the same test in Chromium and Firefox using projects.

## 13. Interview Preparation Tips

- Explain why a locator is needed before listing locator methods.
- Give a practical example for each built-in locator.
- Be ready to explain strict mode violations and how to resolve them.
- Understand the difference between test timeout and assertion timeout.
- Explain how `baseURL`, `headless`, `retries`, `workers`, and `reporter` affect execution.
- Be prepared to write a small configuration file without referring to notes.
- Explain why tests should be independent before enabling parallel execution.
