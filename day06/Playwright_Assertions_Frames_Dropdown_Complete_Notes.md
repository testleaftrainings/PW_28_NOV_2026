# Playwright Training Notes: Assertions, Frames and Dropdown Handling

## 1. Playwright Assertions

### 1.1 What is an assertion?

An assertion is a validation used to check whether the actual application behavior matches the expected result.

In Playwright Test, assertions are commonly written with `expect()`.

```typescript
import { test, expect } from "@playwright/test";

test("Verify page assertions", async ({ page }) => {
    await page.goto("https://leaftaps.com/opentaps/control/main");

    await expect(page).toHaveTitle("Leaftaps - TestLeaf Automation");
    await expect(page).toHaveURL(/opentaps/);
});
```

### 1.2 Hard assertions

A hard assertion is written using `await expect(...)`.

- If it passes, the test continues.
- If it fails, the test fails at that point and the remaining test steps are not executed.

Example:

```typescript
// Verify that the username field is visible
await expect(page.getByRole("textbox", { name: "Username" })).toBeVisible();
```

### 1.3 Soft assertions

A soft assertion is written using `await expect.soft(...)`.

- If it fails, Playwright records the failure.
- The test continues executing subsequent steps.
- The test is still marked as failed at the end if a soft assertion failed.

Example:

```typescript
// Validate the page title without immediately stopping the test
await expect.soft(page).toHaveTitle(
    "Leaftaps - TestLeaf Automation",
    { timeout: 10000 }
);

// The test continues to the next step
await expect(page).toHaveURL(/opentaps/);
```

### 1.4 Complete assertion example from the Leaftaps page

```typescript
import { test, expect } from "@playwright/test";

// Create a test to verify Playwright assertions
test("Test to verify assertions", async ({ page }) => {

    // Load the Leaftaps application
    await page.goto("https://leaftaps.com/opentaps/control/main");

    // Validate the page title using a soft assertion
    await expect.soft(page).toHaveTitle(
        "Leaftaps - TestLeaf Automation",
        { timeout: 10000 }
    );

    // Validate the URL using a hard assertion
    await expect(page).toHaveURL(/opentaps/);

    // Locate the Username textbox using its role and accessible name
    const usernameField = page.getByRole("textbox", {
        name: "Username"
    });

    // Verify that the Username textbox is visible
    await expect(usernameField).toBeVisible();

    // Locate the Username label using XPath
    const usernameLabel = page.locator("//label[text()='Username']");

    // Verify the exact text of the Username label
    await expect(usernameLabel).toHaveText("Username");

    // Print a completion message
    console.log("Code Completed");
});
```

**Important:** Always `await` Playwright web-first assertions. For example, use `await expect(usernameLabel).toHaveText("Username")`, not `expect(usernameLabel).toHaveText("Username")`.

### 1.5 Page assertions

Page assertions validate page-level information.

| Assertion | Purpose | Example |
|---|---|---|
| `toHaveTitle()` | Validates the page title | `await expect(page).toHaveTitle("Home")` |
| `toHaveURL()` | Validates the current URL | `await expect(page).toHaveURL(/dashboard/)` |

### 1.6 Locator assertions

Locator assertions validate elements on the page.

| Assertion | Purpose |
|---|---|
| `toBeVisible()` | Element is visible |
| `toBeHidden()` | Element is hidden or not visible |
| `toBeEnabled()` | Element is enabled |
| `toBeDisabled()` | Element is disabled |
| `toBeEditable()` | Element is editable |
| `toHaveText()` | Element has the expected text |
| `toContainText()` | Element contains the expected text |
| `toHaveValue()` | Input has the expected value |
| `toHaveAttribute()` | Element has the expected attribute |
| `toHaveCount()` | Locator matches the expected number of elements |
| `toBeChecked()` | Checkbox or radio button is checked |

Examples:

```typescript
// Verify that the Login button is visible
await expect(page.getByRole("button", { name: "Login" })).toBeVisible();

// Verify that the Login button is enabled
await expect(page.getByRole("button", { name: "Login" })).toBeEnabled();

// Verify the input value
await expect(page.locator("#username")).toHaveValue("DemoSalesManager");

// Verify the text displayed by an element
await expect(page.locator("h2")).toHaveText("Welcome");

// Verify that text contains a particular word
await expect(page.locator("h2")).toContainText("Welcome");

// Verify the number of matching elements
await expect(page.locator("select")).toHaveCount(2);
```

### 1.7 `toHaveText()` vs `toContainText()`

- `toHaveText()` checks the expected text (normally the complete text, subject to Playwright's text normalization).
- `toContainText()` checks whether the element's text includes the expected text.

Example:

```typescript
// Verify the complete text
await expect(page.locator("h2")).toHaveText("Welcome to Leaftaps");

// Verify that the element contains this text
await expect(page.locator("h2")).toContainText("Welcome");
```

### 1.8 Generic assertions

Generic assertions validate JavaScript values and are not limited to page elements.

| Matcher | Purpose |
|---|---|
| `toBe()` | Checks strict equality |
| `toEqual()` | Checks deep equality |
| `toContain()` | Checks whether a string or array contains a value |
| `toMatch()` | Checks a string against a regular expression |
| `toBeTruthy()` | Checks whether a value is truthy |
| `toBeFalsy()` | Checks whether a value is falsy |
| `toBeDefined()` | Checks that a value is not `undefined` |
| `toBeUndefined()` | Checks that a value is `undefined` |
| `toBeNull()` | Checks that a value is `null` |
| `toBeGreaterThan()` | Checks whether a number is greater |
| `toBeLessThan()` | Checks whether a number is less |

Examples:

```typescript
// Compare primitive values
expect(10).toBe(10);

// Compare object or array structures
expect([1, 2]).toEqual([1, 2]);

// Verify that an array contains a value
expect(["Chrome", "Firefox"]).toContain("Chrome");

// Verify a numeric condition
expect(10).toBeGreaterThan(5);
```

### 1.9 Assertion timeout

Playwright web-first assertions retry until the condition passes or the assertion timeout is reached.

A timeout can be configured for an individual assertion:

```typescript
// Wait up to 10 seconds for the title assertion
await expect(page).toHaveTitle("Leaftaps - TestLeaf Automation", {
    timeout: 10000
});
```

The default expect timeout in Playwright Test is commonly 5 seconds unless changed in the configuration. Assertion timeout is different from action timeout. An action timeout applies to actions such as `click()`, `fill()`, `check()`, `selectOption()` and `hover()`; its default is commonly 0 (no action-specific timeout), subject to other applicable timeouts.

---

## 2. Playwright Frames

### 2.1 What is a frame?

An iframe (inline frame) is an HTML document embedded inside another HTML document. A page may contain multiple iframes. An iframe can also contain another iframe; this is called a nested frame.

Playwright frame APIs covered here:

- `page.frameLocator()` – locates a frame using a selector and supports locator-based interaction.
- `page.frames()` – returns an array of all attached `Frame` objects, including the main frame.
- `page.mainFrame()` – returns the main frame.
- `page.frame()` – finds a frame by name or URL.

Examples use `https://leafground.com/frame.xhtml`.

### 2.2 Single frame using `frameLocator()`

```typescript
import { test, expect } from "@playwright/test";

// Create a test to learn single-frame handling
test("Test to learn frames", async ({ page }) => {

    // Open the LeafGround frames page
    await page.goto("https://leafground.com/frame.xhtml");

    // Locate the iframe using its src attribute
    const frameReference = page.frameLocator("[src='default.xhtml']");

    // Locate and click the button inside the iframe
    await frameReference.getByRole("button", { name: "Click Me" }).click();

    // Verify the expected response (confirm the actual text in the application)
    await expect(
        frameReference.getByRole("button", { name: "Hurray! You Clicked Me" })
    ).toBeVisible();
});
```

`frameLocator()` identifies the iframe. Locators chained from it search inside that iframe. A locator created directly from the main `page` does not automatically search inside the iframe.

### 2.3 Nested frames

A nested frame is an iframe located inside another iframe.

```text
Main webpage
    |
    +-- Outer iframe: page.xhtml
            |
            +-- Inner iframe: framebutton.xhtml
                    |
                    +-- Button: Click Me
```

```typescript
import { test, expect } from "@playwright/test";

// Create a test to learn nested-frame handling
test("Test to learn nested frames", async ({ page }) => {

    // Open the LeafGround frames page
    await page.goto("https://leafground.com/frame.xhtml");

    // Locate the outer iframe
    const outerFrame = page.frameLocator("[src='page.xhtml']");

    // Locate the inner iframe inside the outer iframe
    const innerFrame = outerFrame.frameLocator("[src='framebutton.xhtml']");

    // Locate and click the button inside the inner iframe
    await innerFrame.getByRole("button", { name: "Click Me" }).click();

    // Verify the expected response (confirm the actual text in the application)
    await expect(
        innerFrame.getByRole("button", { name: "Hurray! You Clicked Me" })
    ).toBeVisible();
});
```

For additional nesting levels, continue chaining `frameLocator()` calls from the parent frame locator.

### 2.4 Get all frames using `page.frames()`

`page.frames()` returns an array of all frames attached to the page, including the main frame. Its return type is `Frame[]`.

```typescript
import { test, expect } from "@playwright/test";

// Create a test to retrieve and inspect frames
test("Test to learn frames using page.frames()", async ({ page }) => {

    // Open the LeafGround frames page
    await page.goto("https://leafground.com/frame.xhtml");

    // Retrieve all attached frames
    const allFrames = page.frames();

    // Print the total number of frames
    console.log("Total Frames:", allFrames.length);

    // Print each frame's index, URL, and name
    for (let i = 0; i < allFrames.length; i++) {
        console.log("Frame Index:", i);
        console.log("Frame URL:", allFrames[i].url());
        console.log("Frame Name:", allFrames[i].name());
    }

    // Access the first iframe, assuming it is at index 1
    // Index 0 commonly represents the main frame
    await allFrames[1].getByRole("button", { name: "Click Me" }).click();

    // Verify the expected response (confirm the actual text in the application)
    await expect(
        allFrames[1].getByRole("button", { name: "Hurray! You Clicked Me" })
    ).toBeVisible();
});
```

The example index is not guaranteed. The number and order of frames depend on the webpage. Inspect frame URLs and names before relying on a particular index.

### 2.5 Useful frame APIs

| API / Method | Purpose |
|---|---|
| `page.frames()` | Returns all attached frames as an array |
| `page.mainFrame()` | Returns the main frame |
| `page.frame({ name: "frameName" })` | Finds a frame by name |
| `page.frame({ url: /pattern/ })` | Finds a frame by URL pattern |
| `frame.url()` | Returns the frame URL |
| `frame.name()` | Returns the frame name |
| `frame.getByRole()` | Locates an element in that frame |
| `frame.locator()` | Creates a locator in that frame |

`page.frame()` returns a `Frame` or `null`. Check for `null` before using it:

```typescript
// Find a frame by URL
const frame = page.frame({ url: /default\.xhtml/ });

// Check whether the frame was found
if (frame) {

    // Click the button inside the frame
    await frame.getByRole("button", { name: "Click Me" }).click();
}
```

### 2.6 Frame API comparison

| Feature | `frameLocator()` | `page.frames()` | `page.frame()` |
|---|---|---|---|
| Return type | `FrameLocator` | `Frame[]` | `Frame` or `null` |
| Purpose | Locate a frame through a selector | Retrieve all attached frames | Find one frame by name or URL |
| Access | Selector and locator chaining | Array indexing or iteration | Name or URL options |
| Nested frames | Chain `frameLocator()` | Work with relevant `Frame` objects | Find a frame by identifying information |

### 2.7 Frame best practices

- Use `frameLocator()` when the iframe selector is known.
- Use `page.frames()` to inspect or iterate through all frames.
- Use `page.frame()` to find a frame by name or URL.
- Do not assume a fixed array index identifies the same iframe on every page.
- Await asynchronous actions such as `click()`.
- Prefer web-first assertions over fixed waits.

---

## 3. Playwright Dropdown Handling

### 3.1 What is a dropdown?

A dropdown is a user interface control that allows a user to select one or more options. In HTML, a native dropdown is generally represented by a `<select>` element containing `<option>` elements.

Playwright handles native HTML select elements using `selectOption()`.

### 3.2 Locate a dropdown

A dropdown can be located using a CSS selector, XPath, or a suitable Playwright locator.

```typescript
// Locate a dropdown by its id using CSS
const countryDropdown = page.locator("#country");

// Locate a dropdown using XPath
const stateDropdown = page.locator("//select[@id='state']");

// Locate a dropdown by its label
const cityDropdown = page.getByLabel("City");
```

Use the locator that best identifies the actual dropdown in the application.

### 3.3 Select an option by value

Use the option's HTML `value` attribute.

```typescript
// Select the option whose value is "IN"
await countryDropdown.selectOption({ value: "IN" });
```

Example HTML:

```html
<select id="country">
    <option value="US">United States</option>
    <option value="IN">India</option>
    <option value="UK">United Kingdom</option>
</select>
```

### 3.4 Select an option by label

Use the visible text of the option.

```typescript
// Select the option whose visible label is "India"
await countryDropdown.selectOption({ label: "India" });
```

### 3.5 Select an option by index

Use the zero-based index of the option.

```typescript
// Select the option at index 1
await countryDropdown.selectOption({ index: 1 });
```

For the example HTML above:
- Index `0` is United States.
- Index `1` is India.
- Index `2` is United Kingdom.

The index is zero-based.

### 3.6 Select using a string value

For a native select, you can also pass the option value directly:

```typescript
// Select the option with value "IN"
await countryDropdown.selectOption("IN");
```

### 3.7 Read dropdown options

Use locator methods to inspect the options.

```typescript
// Locate all option elements inside the dropdown
const options = countryDropdown.locator("option");

// Get the number of options
const optionCount = await options.count();
console.log("Option count:", optionCount);

// Loop through the options and print their visible text
for (let i = 0; i < optionCount; i++) {
    console.log(await options.nth(i).innerText());
}
```

### 3.8 Use `allTextContents()` to get option texts

```typescript
// Retrieve the text content of all options
const optionTexts = await countryDropdown.locator("option").allTextContents();

// Print all option texts
console.log(optionTexts);
```

`allTextContents()` returns a `string[]`.

### 3.9 Use `all()` to get option locators

```typescript
// Retrieve all option locators
const allOptions = await countryDropdown.locator("option").all();

// Print the number of retrieved option locators
console.log(allOptions.length);

// Loop through the locators and print their text
for (const option of allOptions) {
    console.log(await option.innerText());
}
```

`all()` returns an array of locators (`Locator[]`). Unlike `count()`, it does not wait for elements to appear. If the list is dynamic, use an appropriate wait or assertion before reading it.

### 3.10 Validate the selected dropdown value

Use `toHaveValue()` to validate the selected option's value.

```typescript
// Select India using its value
await countryDropdown.selectOption({ value: "IN" });

// Verify that the dropdown's selected value is "IN"
await expect(countryDropdown).toHaveValue("IN");
```

To validate the selected visible text, read the selected option's text and compare it:

```typescript
// Read the selected option's visible text
const selectedText = await countryDropdown.locator("option:checked").innerText();

// Compare the selected text
expect(selectedText).toBe("India");
```

### 3.11 Handling multiple dropdowns

Locate each dropdown separately and select the required option.

```typescript
// Locate the country dropdown
const countryDropdown = page.locator("#country");

// Locate the state dropdown
const stateDropdown = page.locator("#state");

// Select a country
await countryDropdown.selectOption({ label: "India" });

// Select a state
await stateDropdown.selectOption({ label: "Tamil Nadu" });
```

You can also store dropdown locators in an array and iterate over them, but each selection must use the correct option for that dropdown.

### 3.12 Multi-select dropdowns

A native HTML multi-select dropdown uses the `multiple` attribute.

Example HTML:

```html
<select id="skills" multiple>
    <option value="js">JavaScript</option>
    <option value="ts">TypeScript</option>
    <option value="pw">Playwright</option>
</select>
```

Select multiple options by passing an array of values:

```typescript
// Locate the multi-select dropdown
const skillsDropdown = page.locator("#skills");

// Select multiple options by their values
await skillsDropdown.selectOption(["js", "ts", "pw"]);
```

You can also use option objects in an array:

```typescript
// Select multiple options by their visible labels
await skillsDropdown.selectOption([
    { label: "JavaScript" },
    { label: "TypeScript" }
]);
```

**Important:** Passing an array to `selectOption()` is intended for a `<select multiple>` element. A normal single-select dropdown accepts only one selected option.

### 3.13 Verify a multi-select dropdown

```typescript
// Verify the selected values
await expect(skillsDropdown).toHaveValues(["js", "ts", "pw"]);
```

The order of selected values should be considered when validating the expected array.

### 3.14 Native dropdown vs custom dropdown

`selectOption()` is for native HTML `<select>` elements. Some modern applications build custom dropdowns using `div`, `li`, buttons, or other elements. These are not native select controls.

For a custom dropdown, interact with its visible UI:

```typescript
// Open the custom dropdown
await page.getByRole("button", { name: "Select Country" }).click();

// Choose an option from the opened list
await page.getByText("India", { exact: true }).click();
```

Adjust the locators to match the actual application's accessible roles and DOM structure. Do not use `selectOption()` on a custom dropdown that is not an HTML `<select>`.

### 3.15 Dropdown best practices

- Confirm whether the control is a native `<select>` or a custom dropdown.
- Use `selectOption()` for native `<select>` controls.
- Select by value when the option value is known and stable.
- Select by label when the visible option text is the clearest identifier.
- Use index only when the option order is known and stable.
- Use `count()`, `nth()`, `all()`, or `allTextContents()` to inspect option lists.
- Use `toHaveValue()` or `toHaveValues()` to validate selections.
- Use an array with `selectOption()` for a native multi-select control with the `multiple` attribute.

---

## 4. Quick Revision Table

| Topic | Key syntax |
|---|---|
| Hard assertion | `await expect(locator).toBeVisible()` |
| Soft assertion | `await expect.soft(page).toHaveTitle("Title")` |
| Page title | `await expect(page).toHaveTitle("Title")` |
| URL | `await expect(page).toHaveURL(/path/)` |
| Exact text | `await expect(locator).toHaveText("Text")` |
| Partial text | `await expect(locator).toContainText("Text")` |
| Input value | `await expect(locator).toHaveValue("Value")` |
| Single frame | `page.frameLocator("iframe-selector")` |
| Nested frame | `outerFrame.frameLocator("inner-selector")` |
| All frames | `page.frames()` |
| Main frame | `page.mainFrame()` |
| Find frame by URL/name | `page.frame({ url: /pattern/ })` / `page.frame({ name: "name" })` |
| Select by value | `selectOption({ value: "IN" })` |
| Select by label | `selectOption({ label: "India" })` |
| Select by index | `selectOption({ index: 1 })` |
| Read option count | `locator("option").count()` |
| Read all option texts | `locator("option").allTextContents()` |
| Multi-select | `selectOption(["js", "ts"])` |
| Validate single selection | `toHaveValue("IN")` |
| Validate multiple selections | `toHaveValues(["js", "ts"])` |

## 5. Final Takeaways

1. Assertions validate application behavior against expected results.
2. Hard assertions stop the test at the failure point; soft assertions record failures and allow execution to continue.
3. Always await Playwright web-first assertions.
4. Use `frameLocator()` for selector-based frame interaction and chain it for nested frames.
5. Use `page.frames()` to inspect all frames; do not assume a fixed frame index.
6. Use `selectOption()` for native HTML select elements.
7. Select native dropdown options by value, label, or zero-based index.
8. Use an array for selecting multiple options only when the native select supports `multiple`.
9. Use `toHaveValue()` and `toHaveValues()` to validate selected values.
10. For custom dropdowns, interact with their visible controls and options rather than using `selectOption()`.
