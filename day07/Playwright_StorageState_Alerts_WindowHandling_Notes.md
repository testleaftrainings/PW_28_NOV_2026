# Testleaf Trainings
## Playwright with TypeScript – Storage State, Alerts, and Window Handling

---

## 1. Learning Objectives

By the end of this module, learners should be able to:
- Explain Playwright storage state and its purpose.
- Save an authenticated browser session and reuse it in another test.
- Understand cookies and local storage in authentication.
- Handle JavaScript alert, confirm, and prompt dialogs.
- Register dialog event listeners before triggering dialogs.
- Handle newly opened tabs and windows using Playwright events.
- Distinguish between the original page and a newly opened page.
- Use assertions and event-based waits instead of unnecessary fixed delays.

---

# 2. Storage State

## 2.1 What is Storage State?

Storage state is a snapshot of supported browser storage information that Playwright can save to a JSON file and reuse when creating a browser context.

It commonly includes:
- Cookies
- Local storage
- IndexedDB data when explicitly requested and supported by the Playwright version

**Important:** Session storage is not included in the standard storage state snapshot.

## 2.2 Why Do We Use Storage State?

Without storage state, every test may need to navigate to the login page, enter credentials, click Login, and wait for the authenticated page. This repeats the same steps and increases execution time.

With storage state:
1. Perform login once in a setup or authentication test.
2. Save the authenticated browser state to a JSON file.
3. Configure subsequent tests to use that file.
4. Start tests with the saved session, provided the session is still valid.

## 2.3 Saving Storage State

```typescript
import { test, expect } from "@playwright/test";

// Create a test to log in and save the authenticated browser state.
test("Save the authenticated session", async ({ page }) => {

    // Navigate to the Leaftaps login page.
    await page.goto("https://leaftaps.com/opentaps/control/login");

    // Enter the username.
    await page.locator("#username").fill("Demosalesmanager");

    // Enter the password.
    await page.getByLabel("Password").fill("crmsfa");

    // Click the Login button.
    await page.getByRole("button", { name: "Login" }).click();

    // Verify that login succeeded before saving the state.
    await expect(page.getByText("CRM/SFA")).toBeVisible();

    // Save cookies and local storage to a JSON file.
    await page.context().storageState({ path: "SSData/login_leaftaps.json" });

});
```

### Explanation

| Statement | Purpose |
|---|---|
| `page.context()` | Gets the BrowserContext associated with the page. |
| `storageState()` | Captures the current browser storage state. |
| `path` | Specifies where the JSON file should be saved. |

Create the `SSData` directory before running the test if it does not already exist.

## 2.4 Reusing Storage State

Use `test.use()` to configure the saved state for tests in the relevant scope.

```typescript
import { test, expect } from "@playwright/test";

// Configure tests in this file to use the saved authenticated state.
test.use({ storageState: "SSData/login_leaftaps.json" });

// Create a test to verify the Create Lead functionality.
test("Create a lead using the saved session", async ({ page }) => {

    // Navigate to the application's authenticated landing page.
    await page.goto("https://leaftaps.com/opentaps/control/main");

    // Open the Leads section.
    await page.getByText("Leads", { exact: true }).click();

    // Open the Create Lead page.
    await page.getByRole("link", { name: "Create Lead" }).click();

    // Enter the company name.
    await page.locator("#createLeadForm_companyName").fill("Testleaf");

    // Enter the first name.
    await page.locator("#createLeadForm_firstName").fill("Vineeth");

    // Enter the last name.
    await page.locator("#createLeadForm_lastName").fill("Rajendran");

    // Submit the Create Lead form.
    await page.locator("[name='submitButton']").click();

    // Verify a suitable success condition from the application's actual page.
    await expect(page).toHaveURL(/viewLead/);

});
```

Adjust the landing URL and final assertion to match the application's actual behavior.

## 2.5 Suggested Project Structure

```text
playwright-project/
├── tests/
│   ├── authentication.spec.ts
│   └── lead.spec.ts
├── SSData/
│   └── login_leaftaps.json
├── playwright.config.ts
├── package.json
└── .gitignore
```

Add the authentication-state folder to `.gitignore`:

```gitignore
# Do not commit saved authenticated browser state.
SSData/
```

Storage state may contain session credentials or tokens. Do not commit it to Git or share it publicly.

## 2.6 Recommended Practices

- Save storage state only after confirming that login succeeded.
- Keep authentication setup separate from business-functionality tests.
- Reuse the state only for the intended environment and account.
- Regenerate the state when it expires or becomes invalid.
- Keep authentication files out of source control.
- Avoid sharing one mutable account across parallel tests if sessions can be invalidated or modified.
- Remember that storage state does not reproduce every aspect of a browser session; session storage and other runtime state may need separate handling.

---

# 3. JavaScript Alerts and Dialogs

## 3.1 What is a JavaScript Dialog?

A JavaScript dialog is a browser-native message or input box displayed by a page. The three common types are:
1. Alert
2. Confirm
3. Prompt

These dialogs are different from HTML modal pop-ups that are part of the webpage DOM.

## 3.2 Types of JavaScript Dialogs

| Dialog | Purpose | Playwright handling |
|---|---|---|
| Alert | Displays an informational message, usually with OK. | `dialog.accept()` |
| Confirm | Asks the user to confirm or cancel. | `dialog.accept()` or `dialog.dismiss()` |
| Prompt | Displays a message and an input field. | `dialog.accept("text")` or `dialog.dismiss()` |

## 3.3 Important Dialog Methods

| Method | Description |
|---|---|
| `dialog.type()` | Returns `alert`, `confirm`, `prompt`, or `beforeunload`. |
| `dialog.message()` | Returns the dialog message. |
| `dialog.accept()` | Accepts the dialog. |
| `dialog.accept("text")` | Accepts a prompt with supplied text. |
| `dialog.dismiss()` | Dismisses the dialog. |
| `dialog.defaultValue()` | Returns the prompt's default value. |

## 3.4 Handling Alerts Using an Event Listener

Register the event listener **before** performing the action that triggers the dialog.

```typescript
import { test } from "@playwright/test";

// Create a test to handle JavaScript dialogs.
test("Handle JavaScript alerts", async ({ page }) => {

    // Navigate to the LeafGround alert page.
    await page.goto("https://leafground.com/alert.xhtml");

    // Register an event listener before triggering any dialog.
    page.on("dialog", async (dialogAlert) => {

        // Check whether the dialog is a simple alert.
        if (dialogAlert.type() === "alert") {

            // Print the alert message.
            console.log(dialogAlert.message());

            // Accept the alert.
            await dialogAlert.accept();

        }

        // Check whether the dialog is a confirmation dialog.
        else if (dialogAlert.type() === "confirm") {

            // Print the confirmation message.
            console.log(dialogAlert.message());

            // Accept the confirmation dialog.
            await dialogAlert.accept();

        }

        // Check whether the dialog is a prompt dialog.
        else if (dialogAlert.type() === "prompt") {

            // Print the prompt message.
            console.log(dialogAlert.message());

            // Accept the prompt and provide input text.
            await dialogAlert.accept("Prompt alert handled");

        }

    });

    // Click the button that triggers the simple alert.
    await page.locator("//h5[text()=' Alert (Simple Dialog)']/following-sibling::button").click();

    // Click the button that triggers the confirmation dialog.
    await page.locator("//h5[text()=' Alert (Confirm Dialog)']/following-sibling::button").click();

    // Click the button that triggers the prompt dialog.
    await page.locator("//h5[text()=' Alert (Prompt Dialog)']/following-sibling::button").click();

});
```

## 3.5 Why Must the Listener Be Registered Before the Click?

A JavaScript dialog can block page interaction until it is handled. The safe sequence is:
1. Register the dialog listener.
2. Perform the click that triggers the dialog.
3. Read the dialog details if required.
4. Accept or dismiss the dialog.

If the listener is registered after the click, the dialog may already be blocking the page.

## 3.6 Accepting or Dismissing a Confirm Dialog

```typescript
import { test } from "@playwright/test";

// Create a test to demonstrate dismissing a confirm dialog.
test("Dismiss a confirm dialog", async ({ page }) => {

    // Navigate to the alert page.
    await page.goto("https://leafground.com/alert.xhtml");

    // Register a one-time dialog handler.
    page.once("dialog", async (dialog) => {

        // Print the dialog type.
        console.log(dialog.type());

        // Dismiss the confirmation dialog.
        await dialog.dismiss();

    });

    // Trigger the confirmation dialog.
    await page.locator("//h5[text()=' Alert (Confirm Dialog)']/following-sibling::button").click();

});
```

Use `page.once()` when the handler is intended for one dialog only. Use `page.on()` when the handler should remain active for multiple dialogs.

## 3.7 Common Mistakes

- Registering the listener after clicking the trigger button.
- Forgetting to accept or dismiss the dialog.
- Treating a JavaScript dialog as a normal DOM locator.
- Using `accept("text")` for an alert instead of a prompt.
- Registering a persistent `page.on()` handler when a one-time handler is more appropriate.
- Assuming an HTML modal and a JavaScript dialog are handled in the same way.

---

# 4. Window and Tab Handling

## 4.1 How Does Playwright Handle Windows and Tabs?

In Playwright, a browser tab or window is represented by a `Page` object. A `BrowserContext` can contain multiple pages. When an application opens a new tab or window, Playwright can listen for the context's `page` event.

| Object | Description |
|---|---|
| `Browser` | Represents the browser instance. |
| `BrowserContext` | Represents an isolated browser session. |
| `Page` | Represents an individual tab or page. |
| `context.waitForEvent("page")` | Waits for a new page to be created in the context. |

## 4.2 Handling a New Tab or Window

The sequence is:
1. Create a promise that waits for the new `page` event.
2. Click the button that opens the new tab or window.
3. Await the promise to obtain the new `Page` object.
4. Wait for the new page to load as required.
5. Interact with the new page.

```typescript
import { test, expect } from "@playwright/test";

// Create a test to handle a newly opened browser window.
test("Handle a new browser window", async ({ page, context }) => {

    // Navigate to the LeafGround window-handling page.
    await page.goto("https://leafground.com/window.xhtml");

    // Register a listener that waits for a new page to open.
    const newPagePromise = context.waitForEvent("page");

    // Click the button that opens a new browser window.
    await page.locator("//h5[text()='Click and Confirm new Window Opens']/following-sibling::button").click();

    // Wait for the new page and store its Page object.
    const newPage = await newPagePromise;

    // Wait for the new page to reach the load state.
    await newPage.waitForLoadState("load");

    // Enter an email address in the newly opened page.
    await newPage.getByRole("textbox", { name: "E-mail Address" }).fill("vineeth@example.com");

    // Verify the entered email address.
    await expect(newPage.getByRole("textbox", { name: "E-mail Address" })).toHaveValue("vineeth@example.com");

    // Bring the original page to the foreground.
    await page.bringToFront();

});
```

Verify the locator and expected page content against the current version of the target website.

## 4.3 Why Do We Not Write `await` While Registering the Event?

```typescript
// Register the event promise without waiting immediately.
const newPagePromise = context.waitForEvent("page");

// Trigger the action that opens the new page.
await page.getByRole("button", { name: "Open" }).click();

// Await the event after triggering the action.
const newPage = await newPagePromise;
```

`waitForEvent()` returns a Promise. Create the promise before the click so Playwright is already waiting for the event.

If you await the event before the click, the test can remain waiting because the action that triggers the new page has not yet happened.

**Key concept:** Register first, trigger second, await the result third.

## 4.4 `page` vs `newPage`

| Variable | Meaning |
|---|---|
| `page` | The original page supplied by the Playwright fixture. |
| `newPage` | The newly opened page returned by the context event. |

Use the correct page variable when locating and interacting with elements.

## 4.5 Bringing a Page to the Foreground

```typescript
// Bring the original page to the foreground.
await page.bringToFront();

// Bring the newly opened page to the foreground.
await newPage.bringToFront();
```

`bringToFront()` changes which page is foregrounded. It does not close other pages or switch the variable references.

## 4.6 Handling a Popup Opened by a Specific Page

When a click opens a popup from a particular page, `page.waitForEvent("popup")` can be used.

```typescript
import { test, expect } from "@playwright/test";

// Create a test to handle a popup opened by the current page.
test("Handle a popup", async ({ page }) => {

    // Navigate to the application page.
    await page.goto("https://example.com");

    // Register the popup listener before clicking.
    const popupPromise = page.waitForEvent("popup");

    // Click the control that opens the popup.
    await page.getByRole("link", { name: "Open popup" }).click();

    // Wait for the popup page.
    const popup = await popupPromise;

    // Wait for the popup to load.
    await popup.waitForLoadState("domcontentloaded");

    // Verify the popup URL or another reliable page condition.
    await expect(popup).toHaveURL(/popup/);

});
```

Replace the example URL and locator with elements from the actual application.

## 4.7 `context.waitForEvent("page")` vs `page.waitForEvent("popup")`

| Feature | `context.waitForEvent("page")` | `page.waitForEvent("popup")` |
|---|---|---|
| Scope | Browser context | Specific page |
| Purpose | Waits for a new page in the context | Waits for a popup opened by the page |
| Use case | New page created within the context | Popup associated with the current page |

## 4.8 Common Mistakes

- Waiting for the new page after clicking instead of registering the event first.
- Awaiting the event promise before performing the triggering action.
- Interacting with the original `page` instead of the new page.
- Assuming a new tab is a separate browser context.
- Using a fixed timeout instead of waiting for a meaningful event or condition.
- Clicking the popup trigger more than once unintentionally.

---

# 5. Quick Revision

| Topic | Key Point |
|---|---|
| Storage state | Saves reusable browser storage information. |
| `storageState()` | Saves or loads browser storage state. |
| `test.use()` | Configures options for tests in the relevant scope. |
| Cookies | Often used by applications to maintain sessions. |
| Local storage | Stores data in the browser for an origin. |
| `page.on("dialog")` | Listens for JavaScript dialogs. |
| `dialog.accept()` | Accepts a dialog. |
| `dialog.dismiss()` | Dismisses a dialog. |
| `dialog.accept("text")` | Submits text in a prompt. |
| `context.waitForEvent("page")` | Waits for a new page in the context. |
| `page.waitForEvent("popup")` | Waits for a popup opened by the current page. |
| `bringToFront()` | Brings a page to the foreground. |

# 6. Classroom Practice Tasks

## Task 1 – Storage State
1. Open the Leaftaps application.
2. Log in using valid credentials.
3. Verify that the login is successful.
4. Save the storage state in a JSON file.
5. Configure another test to reuse the saved state.
6. Open the Leads section without performing the login steps again.
7. Confirm that the test can access an authenticated page.

## Task 2 – Alerts
1. Open the LeafGround alert page.
2. Handle a simple alert.
3. Handle a confirmation dialog by accepting it.
4. Handle a confirmation dialog by dismissing it.
5. Handle a prompt dialog by entering text.
6. Print the dialog message in the terminal.

## Task 3 – Window Handling
1. Open the LeafGround window page.
2. Register a listener for a new page.
3. Click the button that opens a new window.
4. Capture the new page object.
5. Enter text in a textbox in the new page.
6. Verify the entered text.
7. Bring the original page to the foreground.

---

# 7. Best Practices Checklist

- [ ] Verify login success before saving storage state.
- [ ] Keep storage state files out of source control.
- [ ] Use meaningful file and variable names.
- [ ] Register dialog listeners before triggering dialogs.
- [ ] Accept or dismiss every handled dialog.
- [ ] Register page or popup listeners before clicking.
- [ ] Interact with the correct `Page` object.
- [ ] Prefer assertions and event-based waits over fixed timeouts.
- [ ] Use stable and meaningful locators.
