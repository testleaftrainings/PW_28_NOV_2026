# Testleaf Trainings
## Playwright with TypeScript – Interview Questions and Answers
### Topics: Storage State, Alerts, and Window Handling

---

## 1. Fundamentals

### Q1. What is Playwright?
**Answer:** Playwright is an end-to-end browser automation framework that supports Chromium, Firefox, and WebKit. It provides APIs to interact with web pages, browser contexts, tabs, and browser events.

### Q2. What is a BrowserContext in Playwright?
**Answer:** A BrowserContext represents an isolated browser session. It can maintain its own cookies, storage, permissions, and pages. Multiple pages can exist within one context.

### Q3. What is a Page in Playwright?
**Answer:** A Page represents an individual browser tab or popup. We use the Page object to navigate, locate elements, interact with the UI, and listen for page-level events.

---

## 2. Storage State – Interview Questions

### Q4. What is storage state in Playwright?
**Answer:** Storage state is a snapshot of browser storage information that Playwright can save to a JSON file and reuse when creating a browser context. It is commonly used to reuse an authenticated session.

### Q5. Why do we use storage state?
**Answer:** It avoids repeating login steps in every test. We can authenticate once, save the browser state, and reuse it in subsequent tests, reducing execution time and duplicate code.

### Q6. Which browser data can be stored in a Playwright storage state file?
**Answer:** It can include cookies and local storage. IndexedDB can also be included when explicitly requested and supported by the Playwright version. Session storage is not included in the standard snapshot.

### Q7. How do you save storage state?
**Answer:**
```typescript
// Save the current browser context's storage state to a JSON file.
await page.context().storageState({ path: "SSData/login.json" });
```

### Q8. What does `page.context()` return?
**Answer:** It returns the BrowserContext associated with the current Page.

### Q9. How do you reuse a saved storage state in a test file?
**Answer:**
```typescript
// Configure tests in this file to use the saved browser state.
test.use({ storageState: "SSData/login.json" });
```

### Q10. Does storage state automatically log in to every application?
**Answer:** No. It restores supported browser storage data. The application must use that data for authentication, and the saved session must still be valid.

### Q11. Does storage state include session storage?
**Answer:** No. Standard Playwright storage state does not automatically persist session storage. If an application depends on session storage, an additional approach is needed to restore it.

### Q12. Where should the storage state JSON file be stored?
**Answer:** It can be stored in a dedicated folder such as `SSData` or `playwright/.auth`. The folder should be excluded from source control.

### Q13. Why should storage state files not be committed to Git?
**Answer:** They may contain cookies or authentication tokens that could allow access to an application. Treat them as sensitive credentials.

### Q14. What happens if the saved session expires?
**Answer:** The application may redirect the test to the login page or reject the session. Run the authentication setup again to generate a fresh storage state file.

### Q15. Should you save storage state before or after verifying login?
**Answer:** After verifying login. This ensures that the saved state represents a successfully authenticated session.

### Q16. Can different tests use different storage state files?
**Answer:** Yes. Different test files or projects can be configured with different storage state files, for example for different roles or user accounts.

### Q17. What is the difference between performing login in every test and reusing storage state?
**Answer:** Logging in every time repeats UI actions and adds execution time. Reusing storage state starts the test with a previously saved browser session, provided that the session remains valid.

---

## 3. Alerts and Dialogs – Interview Questions

### Q18. What types of JavaScript dialogs are commonly handled in Playwright?
**Answer:** Alert, confirm, and prompt dialogs. Playwright can also expose a `beforeunload` dialog type.

### Q19. How do you handle a JavaScript alert in Playwright?
**Answer:**
```typescript
// Register a listener for the next dialog.
page.once("dialog", async (dialog) => {

    // Accept the alert.
    await dialog.accept();

});

// Click the control that triggers the alert.
await page.getByRole("button", { name: "Show Alert" }).click();
```

### Q20. What is the purpose of the `dialog` event?
**Answer:** The `dialog` event notifies the test when a JavaScript dialog is displayed. The event provides a Dialog object that can be used to inspect and handle the dialog.

### Q21. Why should the dialog listener be registered before clicking the button?
**Answer:** A JavaScript dialog can block page interaction until it is handled. Registering the listener first ensures that Playwright is ready to handle the dialog as soon as it appears.

### Q22. What is the difference between `dialog.accept()` and `dialog.dismiss()`?
**Answer:** `accept()` selects the OK or confirmation action. `dismiss()` selects the Cancel action.

### Q23. How do you enter text into a prompt dialog?
**Answer:**
```typescript
// Accept the prompt and provide the required text.
await dialog.accept("Playwright Training");
```

### Q24. How do you identify the type of dialog?
**Answer:** Use `dialog.type()`. It returns the dialog type, such as `alert`, `confirm`, or `prompt`.

### Q25. How do you retrieve the message displayed in a dialog?
**Answer:** Use `dialog.message()`.

### Q26. How do you retrieve the default value of a prompt dialog?
**Answer:** Use `dialog.defaultValue()`.

### Q27. What is the difference between `page.on("dialog")` and `page.once("dialog")`?
**Answer:** `page.on()` registers a persistent listener that can handle multiple dialog events. `page.once()` registers a listener that runs only for the next matching event.

### Q28. Can you inspect a JavaScript alert using a normal Playwright locator?
**Answer:** No. A JavaScript alert is a browser-native dialog, not an element in the page DOM. It must be handled using the Dialog API.

### Q29. What happens if a dialog is not handled?
**Answer:** The dialog can block page interaction. The test may become stuck or fail because subsequent actions cannot proceed.

### Q30. Are JavaScript alerts and HTML modal pop-ups the same?
**Answer:** No. JavaScript dialogs are browser-native dialogs handled through the `dialog` event. HTML modals are part of the webpage DOM and can generally be handled using normal locators.

### Q31. How would you dismiss a confirmation dialog?
**Answer:**
```typescript
// Register a listener for the next dialog.
page.once("dialog", async (dialog) => {

    // Select Cancel in the confirmation dialog.
    await dialog.dismiss();

});

// Trigger the confirmation dialog.
await page.getByRole("button", { name: "Confirm" }).click();
```

---

## 4. Window and Tab Handling – Interview Questions

### Q32. How does Playwright represent a browser tab?
**Answer:** Playwright represents a browser tab or popup using a Page object.

### Q33. Can one BrowserContext contain multiple pages?
**Answer:** Yes. A BrowserContext can contain multiple Page objects, which represent tabs or windows within that context.

### Q34. How do you handle a newly opened tab or window?
**Answer:** Register a listener using `context.waitForEvent("page")`, perform the action that opens the new page, and then await the promise to obtain the new Page object.

### Q35. Why should `context.waitForEvent("page")` be called before clicking the button?
**Answer:** The event listener must be registered before the event occurs. Otherwise, the new page may open before the test starts waiting for it.

### Q36. Why don't we immediately use `await` when declaring the new page promise?
**Answer:** Awaiting the event before clicking would make the test wait for a page that has not yet been triggered. First create the promise, perform the click, and then await the promise.

### Q37. Explain the following code.
```typescript
// Register a promise to wait for a new page.
const newPagePromise = context.waitForEvent("page");

// Click the button that opens a new tab.
await page.getByRole("button", { name: "Open" }).click();

// Retrieve the newly opened page.
const newPage = await newPagePromise;
```
**Answer:** The first statement starts waiting for the new page event. The click triggers the event. The final statement waits for the event and assigns the newly opened Page object to `newPage`.

### Q38. What is the difference between `page` and `newPage`?
**Answer:** `page` is the original page supplied by the test fixture. `newPage` is the Page object captured when the new tab or window opens.

### Q39. What is the purpose of `waitForLoadState()`?
**Answer:** It waits for the page to reach a specified loading state, such as `load` or `domcontentloaded`. Use it when the test needs to wait for a particular loading milestone.

### Q40. What does `bringToFront()` do?
**Answer:** It brings the specified page to the foreground. It does not close other pages or change the Page object references.

### Q41. What is the difference between `context.waitForEvent("page")` and `page.waitForEvent("popup")`?
**Answer:** `context.waitForEvent("page")` waits for a new page created within the BrowserContext. `page.waitForEvent("popup")` waits for a popup opened by the particular page.

### Q42. Is a newly opened tab a new BrowserContext?
**Answer:** Not necessarily. A new tab or popup is normally represented as another Page in the existing BrowserContext. A new context is a separate isolated browser session.

### Q43. How can you handle a popup opened by the current page?
**Answer:**
```typescript
// Register a listener for a popup opened by the current page.
const popupPromise = page.waitForEvent("popup");

// Click the control that opens the popup.
await page.getByRole("link", { name: "Open popup" }).click();

// Retrieve the popup Page object.
const popup = await popupPromise;
```

### Q44. Why should you avoid using `waitForTimeout()` for window handling?
**Answer:** A fixed timeout does not confirm that the new page has actually opened or loaded. Event-based waiting and meaningful assertions are more reliable.

### Q45. What mistake can occur if you click the same window-opening button twice?
**Answer:** The application may open another tab or window unexpectedly. The test may then interact with the wrong page or leave an unintended extra page open.

---

## 5. Scenario-Based Interview Questions

### Q46. Your test is stuck after clicking a button that triggers an alert. What could be the reason?
**Answer:** The JavaScript dialog may not have been handled. Register a `dialog` event listener before clicking and accept or dismiss the dialog.

### Q47. Your application opens a new tab, but your test continues interacting with the old tab. How would you fix it?
**Answer:** Capture the new Page object using `context.waitForEvent("page")` or `page.waitForEvent("popup")`, then perform subsequent interactions using that new Page object.

### Q48. Your storage state file exists, but the application redirects to the login page. What would you investigate?
**Answer:**
- Whether the file contains the expected cookies or local storage.
- Whether the session has expired.
- Whether the test is using the correct environment and account.
- Whether the application requires session storage or another runtime value.
- Whether login was successfully completed before saving the state.

### Q49. Two tests use the same storage state, but one test logs out and causes the other to fail. What is a possible solution?
**Answer:** Use separate test accounts or isolated authentication states for tests that modify shared session data. Avoid running conflicting session-changing tests concurrently against the same account.

### Q50. You need to test both OK and Cancel actions in a confirmation dialog. How would you approach it?
**Answer:** Create separate test cases. In one test, handle the dialog with `accept()`. In another, handle it with `dismiss()`. Verify the application's resulting behavior in each case.

### Q51. A new page opens, but an element is not immediately available. What should you do?
**Answer:** Wait for an appropriate page loading state if needed, then use a locator assertion such as `toBeVisible()` or another condition that confirms the element is ready. Avoid relying only on a fixed timeout.

### Q52. The application opens a popup from a particular tab. Which event would you prefer?
**Answer:** Prefer `page.waitForEvent("popup")` when the popup is specifically opened by that page. Use the context-level `page` event when you need to observe a new page created anywhere within the context.

---

## 6. Code-Based Practice Questions

### Q53. Identify the issue in the following code.
```typescript
// Wait for a new page before triggering the action.
const newPage = await context.waitForEvent("page");

// Click the button that opens the new page.
await page.getByRole("button", { name: "Open" }).click();
```
**Answer:** The test awaits the new page before triggering the action. It may wait indefinitely. Create the promise first, click the button, and then await the promise.

### Q54. Correct the following dialog-handling code.
```typescript
// Click the button that triggers the alert.
await page.getByRole("button", { name: "Show Alert" }).click();

// Register the dialog listener.
page.on("dialog", async (dialog) => {
    await dialog.accept();
});
```
**Answer:** Register the dialog listener before clicking the button.

```typescript
// Register the dialog listener before the dialog is triggered.
page.once("dialog", async (dialog) => {

    // Accept the dialog.
    await dialog.accept();

});

// Click the button that triggers the alert.
await page.getByRole("button", { name: "Show Alert" }).click();
```

### Q55. Write the statement to save the current browser context's storage state.
**Answer:**
```typescript
// Save the browser context's storage state.
await page.context().storageState({ path: "SSData/login.json" });
```

### Q56. Write the statement to reuse a saved storage state for tests in a file.
**Answer:**
```typescript
// Configure the test file to use the saved storage state.
test.use({ storageState: "SSData/login.json" });
```

### Q57. Write the statement to accept a prompt and enter a value.
**Answer:**
```typescript
// Accept the prompt and enter the required value.
await dialog.accept("Testleaf");
```

### Q58. Write the statement to bring the newly opened page to the foreground.
**Answer:**
```typescript
// Bring the newly opened page to the foreground.
await newPage.bringToFront();
```

---

## 7. Quick Revision Questions

### Q59. Which method saves browser storage state?
**Answer:** `storageState()`.

### Q60. Which event is used to handle JavaScript dialogs?
**Answer:** `dialog`.

### Q61. Which method accepts a JavaScript dialog?
**Answer:** `dialog.accept()`.

### Q62. Which method dismisses a JavaScript dialog?
**Answer:** `dialog.dismiss()`.

### Q63. Which method waits for a new page in a BrowserContext?
**Answer:** `context.waitForEvent("page")`.

### Q64. Which method waits for a popup opened by a specific page?
**Answer:** `page.waitForEvent("popup")`.

### Q65. Which method brings a page to the foreground?
**Answer:** `bringToFront()`.

### Q66. Does storage state automatically include session storage?
**Answer:** No.

### Q67. Can a BrowserContext contain multiple pages?
**Answer:** Yes.

### Q68. Should a storage state file be committed to a public Git repository?
**Answer:** No. It may contain sensitive authentication information.

### Q69. Should the page event listener be registered before or after clicking the trigger?
**Answer:** Before clicking the trigger.

### Q70. Is `waitForTimeout()` the preferred way to wait for a new tab?
**Answer:** No. Use the relevant page or popup event and then wait for meaningful conditions.

---

## 8. Practical Interview Preparation Checklist

- [ ] Explain the purpose of storage state.
- [ ] Demonstrate saving and reusing authentication state.
- [ ] Explain cookies, local storage, and session storage differences.
- [ ] Explain why authentication files must be protected.
- [ ] Handle alert, confirm, and prompt dialogs.
- [ ] Explain `page.on()` versus `page.once()`.
- [ ] Capture a new page using the BrowserContext event.
- [ ] Capture a popup using the Page event.
- [ ] Explain why the event promise is created before the click.
- [ ] Use the correct Page object for interactions.
- [ ] Replace fixed waits with event-based waits and assertions.
