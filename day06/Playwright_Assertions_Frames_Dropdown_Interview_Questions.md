# Playwright Interview Questions and Answers: Assertions, Frames and Dropdown Handling

## Section 1: Assertions – Fundamentals

### 1. What is an assertion in Playwright?
An assertion validates whether the actual application state matches the expected result.

### 2. Which function is commonly used to write assertions in Playwright Test?
`expect()`.

### 3. What is a hard assertion?
A hard assertion uses `await expect(...)`. If it fails, the test fails at that point and subsequent steps in that test are not executed.

### 4. What is a soft assertion?
A soft assertion uses `await expect.soft(...)`. A failure is recorded, but execution continues. The test is still marked failed at the end if a soft assertion failed.

### 5. What is the difference between hard and soft assertions?

| Hard assertion | Soft assertion |
|---|---|
| Uses `expect()` | Uses `expect.soft()` |
| Stops the test at the failure point | Allows subsequent steps to execute |
| Test fails immediately at that assertion | Failure is recorded and reported at the end |

### 6. How do you validate a page title?
```typescript
await expect(page).toHaveTitle("Leaftaps - TestLeaf Automation");
```

### 7. How do you validate the current URL?
```typescript
await expect(page).toHaveURL(/opentaps/);
```

### 8. How do you verify that an element is visible?
```typescript
await expect(page.getByRole("textbox", { name: "Username" })).toBeVisible();
```

### 9. Why should we use `await` with Playwright assertions?
Web-first assertions are asynchronous and retry until the condition passes or the timeout is reached. Awaiting them ensures the test waits for the assertion result.

### 10. What is the difference between `toHaveText()` and `toContainText()`?
`toHaveText()` checks the expected complete text (subject to text normalization). `toContainText()` checks whether the element's text includes the expected text.

### 11. How do you verify an input field's value?
```typescript
await expect(page.locator("#username")).toHaveValue("DemoSalesManager");
```

### 12. How do you verify that a button is enabled?
```typescript
await expect(page.getByRole("button", { name: "Login" })).toBeEnabled();
```

### 13. How do you verify that a checkbox is checked?
```typescript
await expect(page.getByRole("checkbox", { name: "Remember me" })).toBeChecked();
```

### 14. How do you verify the number of matching elements?
```typescript
await expect(page.locator("select")).toHaveCount(2);
```

### 15. What is an assertion timeout?
It is the maximum time a web-first assertion retries for its expected condition before failing. It can be configured for an individual assertion.

### 16. How do you set a timeout for one assertion?
```typescript
await expect(page).toHaveTitle("Home", { timeout: 10000 });
```

### 17. What is the commonly used default expect timeout?
The default expect timeout is commonly 5 seconds unless it is changed in the Playwright configuration.

### 18. Are action timeout and assertion timeout the same?
No. Assertion timeout applies to web-first assertions. Action timeout applies to actions such as `click()`, `fill()`, `check()`, `selectOption()` and `hover()`.

### 19. Name some generic assertions.
`toBe()`, `toEqual()`, `toContain()`, `toMatch()`, `toBeTruthy()`, `toBeFalsy()`, `toBeDefined()`, `toBeUndefined()`, `toBeNull()`, `toBeGreaterThan()` and `toBeLessThan()`.

### 20. What is the difference between `toBe()` and `toEqual()`?
`toBe()` checks strict equality. `toEqual()` checks deep equality of object or array structures.

## Section 2: Assertions – Code and Scenarios

### 21. Identify the mistake in this code.
```typescript
expect(usernameLabel).toHaveText("Username");
```

**Answer:** The assertion is not awaited. Correct code:

```typescript
await expect(usernameLabel).toHaveText("Username");
```

### 22. What happens when a soft assertion fails?
Playwright records the failure and continues executing subsequent test steps. The test is reported as failed at the end.

### 23. What happens when a hard assertion fails?
The test fails at that assertion, and the remaining steps in that test are not executed.

### 24. How do you validate a page title without stopping immediately if it is incorrect?
```typescript
await expect.soft(page).toHaveTitle("Expected Title");
```

### 25. How do you validate both the page URL and a field's visibility?
```typescript
await expect(page).toHaveURL(/opentaps/);
await expect(page.getByRole("textbox", { name: "Username" })).toBeVisible();
```

### 26. When should you use `toHaveText()`?
When you want to validate the expected complete text of an element.

### 27. When should you use `toContainText()`?
When the element may contain additional text and you only need to verify a particular portion.

### 28. A page title may take a few seconds to load. What should you use?
Use a web-first assertion such as `await expect(page).toHaveTitle(...)`, optionally with a suitable assertion timeout. Avoid an arbitrary fixed wait.

### 29. What is the purpose of `toHaveAttribute()`?
It validates that an element has an expected attribute and value.

### 30. What is the purpose of `toBeEditable()`?
It verifies that an element is editable.

---

## Section 3: Frames – Fundamentals

### 31. What is an iframe?
An iframe is an HTML document embedded inside another HTML document.

### 32. Why do we need to handle frames in automation?
Some application elements are located inside iframes. The automation must access the correct frame before interacting with those elements.

### 33. How do you handle an iframe in Playwright?
Use `page.frameLocator()` to locate the iframe and then locate its elements.

### 34. What is `frameLocator()`?
It creates a frame locator that enables locator-based interaction with elements inside an iframe.

### 35. Can we directly use `page.getByRole()` for an element inside an iframe?
No. A locator created from the main page does not automatically search inside an iframe. Locate the iframe first.

### 36. What is a nested frame?
An iframe located inside another iframe is called a nested frame.

### 37. How do you handle nested frames?
Chain `frameLocator()` calls from the main page to the outer frame and then to the inner frame.

### 38. What is `page.frames()`?
It returns an array of all frames attached to the page, including the main frame.

### 39. What is the return type of `page.frames()`?
`Frame[]`, an array of `Frame` objects.

### 40. Does `page.frames()` include the main frame?
Yes.

### 41. Which index commonly represents the main frame?
Index `0` commonly represents the main frame. Inspect the actual frame list rather than relying on assumptions about other frame indexes.

### 42. Does `allFrames[1]` always represent the required iframe?
No. The number and order of frames depend on the page. Inspect frame URLs or names.

### 43. What does `page.mainFrame()` return?
It returns the `Frame` object representing the top-level page.

### 44. What does `page.frame()` do?
It finds a frame using its name or URL and returns a `Frame` or `null`.

### 45. What is the difference between `Frame` and `FrameLocator`?
A `Frame` represents an attached frame. A `FrameLocator` locates a frame through a selector and supports locator chaining inside it.

## Section 4: Frames – Code and Scenarios

### 46. How do you locate a single frame using its `src` attribute?
```typescript
const frameReference = page.frameLocator("[src='default.xhtml']");
```

### 47. How do you click a button inside a frame?
```typescript
await frameReference.getByRole("button", { name: "Click Me" }).click();
```

### 48. How do you locate an inner frame inside an outer frame?
```typescript
const outerFrame = page.frameLocator("[src='page.xhtml']");
const innerFrame = outerFrame.frameLocator("[src='framebutton.xhtml']");
```

### 49. How do you click a button inside the nested frame?
```typescript
await innerFrame.getByRole("button", { name: "Click Me" }).click();
```

### 50. How do you find the total number of frames?
```typescript
const allFrames = page.frames();
console.log(allFrames.length);
```

### 51. How do you print the URL of every frame?
```typescript
const allFrames = page.frames();

for (let i = 0; i < allFrames.length; i++) {
    console.log(allFrames[i].url());
}
```

### 52. How do you find a frame by name?
```typescript
const frame = page.frame({ name: "frameName" });
```

### 53. How do you find a frame by URL?
```typescript
const frame = page.frame({ url: /default\.xhtml/ });
```

### 54. What should you do if `page.frame()` returns `null`?
Check the result before interacting with it. Confirm that the name or URL pattern matches an attached frame.

### 55. When should you use `page.frames()` instead of `frameLocator()`?
Use `page.frames()` when you need to inspect, count, list, or programmatically select among all attached frames.

### 56. When should you use `frameLocator()` instead of `page.frames()`?
Use `frameLocator()` when you know the iframe selector and want to interact with elements inside it using locator chaining.

### 57. Why should you avoid fixed frame indexes?
The frame order can change as the page changes. A hard-coded index can select the wrong frame.

### 58. What is the purpose of `frame.url()` and `frame.name()`?
They help inspect and identify a frame by its URL and name.

### 59. Is `waitForTimeout()` the preferred way to wait after clicking inside a frame?
No. Prefer a web-first assertion that waits for the expected state. Use fixed waits only when there is a specific reason.

### 60. Which page is used in the frame examples?
`https://leafground.com/frame.xhtml`.

---

## Section 5: Dropdown Handling – Fundamentals

### 61. What is a dropdown?
A dropdown is a control that allows a user to select one or more options. A native HTML dropdown is generally represented by a `<select>` element.

### 62. Which Playwright method is used to select an option in a native dropdown?
`selectOption()`.

### 63. Can a dropdown be located using CSS?
Yes. For example:

```typescript
const countryDropdown = page.locator("#country");
```

### 64. Can a dropdown be located using XPath?
Yes.

```typescript
const countryDropdown = page.locator("//select[@id='country']");
```

### 65. How do you select an option by value?
```typescript
await countryDropdown.selectOption({ value: "IN" });
```

### 66. How do you select an option by visible label?
```typescript
await countryDropdown.selectOption({ label: "India" });
```

### 67. How do you select an option by index?
```typescript
await countryDropdown.selectOption({ index: 1 });
```

### 68. Is the dropdown option index zero-based or one-based?
It is zero-based. Index `0` is the first option and index `1` is the second option.

### 69. Can you pass a string directly to `selectOption()`?
Yes. A string selects the option whose value matches that string.

```typescript
await countryDropdown.selectOption("IN");
```

### 70. What is the difference between selecting by value and selecting by label?
Value uses the option's HTML `value` attribute. Label uses the option's visible text.

### 71. How do you get the number of options in a dropdown?
```typescript
const optionCount = await countryDropdown.locator("option").count();
```

### 72. How do you get all visible option texts?
```typescript
const optionTexts = await countryDropdown.locator("option").allTextContents();
```

### 73. What is the return type of `allTextContents()`?
It returns a `string[]`.

### 74. What does `locator.all()` return?
It returns an array of locators (`Locator[]`) matching the locator at the time the method is called.

### 75. What is the difference between `count()` and `all()`?
`count()` returns the number of matching elements. `all()` returns an array of locator objects for the matching elements.

## Section 6: Dropdown Handling – Multi-Select and Validation

### 76. What is a multi-select dropdown?
A native `<select>` element that allows more than one option to be selected. It uses the HTML `multiple` attribute.

### 77. How do you identify a native multi-select dropdown in HTML?
Look for the `multiple` attribute on the `<select>` element.

### 78. How do you select multiple options by value?
```typescript
await skillsDropdown.selectOption(["js", "ts", "pw"]);
```

### 79. Can you pass an array to `selectOption()` for a normal single-select dropdown?
An array is intended to select multiple options in a native `<select multiple>` element. A normal single-select dropdown accepts one selected option.

### 80. Can you select multiple options by label?
Yes. Pass an array of option objects.

```typescript
await skillsDropdown.selectOption([
    { label: "JavaScript" },
    { label: "TypeScript" }
]);
```

### 81. How do you validate a selected dropdown value?
Use `toHaveValue()`.

```typescript
await expect(countryDropdown).toHaveValue("IN");
```

### 82. How do you validate multiple selected values?
Use `toHaveValues()`.

```typescript
await expect(skillsDropdown).toHaveValues(["js", "ts"]);
```

### 83. How can you read the visible text of the selected option?
```typescript
const selectedText = await countryDropdown.locator("option:checked").innerText();
expect(selectedText).toBe("India");
```

### 84. Can you use `selectOption()` on every dropdown in a web application?
No. `selectOption()` is for native HTML `<select>` elements. Custom dropdowns need to be operated through their visible controls and options.

### 85. What is a custom dropdown?
A dropdown built using elements such as `div`, `li`, buttons, or other custom UI components instead of a native `<select>` element.

## Section 7: Dropdown Handling – Scenarios and Code

### 86. A dropdown has an option with value `IN`. How do you select it?
```typescript
await countryDropdown.selectOption({ value: "IN" });
```

### 87. The option value is unknown, but the visible text is India. How do you select it?
```typescript
await countryDropdown.selectOption({ label: "India" });
```

### 88. You need to select the second option. What index should you use?
Use index `1`, because option indexes are zero-based.

### 89. How do you print every dropdown option using a `for` loop?
```typescript
const options = countryDropdown.locator("option");
const optionCount = await options.count();

for (let i = 0; i < optionCount; i++) {
    console.log(await options.nth(i).innerText());
}
```

### 90. How do you handle two native dropdowns on the same page?
Create separate locators for each dropdown and call `selectOption()` on each with its required option.

### 91. A dropdown has a `multiple` attribute. How do you select three options?
Pass an array of the three option values to `selectOption()`.

### 92. A custom dropdown does not respond to `selectOption()`. Why?
It may not be a native HTML `<select>` element. Open the custom dropdown and click the required visible option.

### 93. How do you validate that the selected value is correct?
Use `await expect(dropdownLocator).toHaveValue("expectedValue")`.

### 94. Why might using an index be less reliable than using a value or label?
The order of options can change. A value or label is often a more stable way to identify the intended option.

### 95. What is the difference between `all()` and `allTextContents()` when reading dropdown options?
`all()` returns locator objects. `allTextContents()` returns the text content of matching elements as a string array.

---

## Section 8: Combined Revision Questions

### 96. Which assertion checks whether an element is visible?
`toBeVisible()`.

### 97. Which assertion checks the value of an input?
`toHaveValue()`.

### 98. Which assertion checks whether an element contains a piece of text?
`toContainText()`.

### 99. Which API returns every attached frame?
`page.frames()`.

### 100. Which API is commonly used to interact with a known iframe selector?
`page.frameLocator()`.

### 101. Which API retrieves the main frame?
`page.mainFrame()`.

### 102. Which API finds a frame by its name or URL?
`page.frame()`.

### 103. Which method selects an option in a native dropdown?
`selectOption()`.

### 104. Which method gets the number of matching option elements?
`count()`.

### 105. Which method returns all matching option texts as strings?
`allTextContents()`.

### 106. Which method validates a single selected value?
`toHaveValue()`.

### 107. Which method validates multiple selected values?
`toHaveValues()`.

### 108. Can an iframe contain another iframe?
Yes. This is called a nested frame.

### 109. Can a native dropdown support multiple selected options?
Yes, when its `<select>` element has the `multiple` attribute.

### 110. What is the most important synchronization practice across these topics?
Await asynchronous actions and web-first assertions. Prefer condition-based waiting over arbitrary fixed waits.

---

## Section 9: Practice Tasks

### Assertions
1. Open the Leaftaps application.
2. Validate the page title.
3. Validate the URL.
4. Verify that the Username textbox is visible.
5. Verify the Username label text.
6. Demonstrate one hard assertion and one soft assertion.
7. Validate a button's enabled state and an input's value.

### Frames
1. Open `https://leafground.com/frame.xhtml`.
2. Locate the single iframe using `frameLocator()`.
3. Click the button inside the iframe.
4. Locate the outer and inner frames using chained `frameLocator()` calls.
5. Click the button inside the nested frame.
6. Use `page.frames()` to print the frame count, URLs and names.
7. Retrieve the main frame using `page.mainFrame()`.
8. Find a frame by URL using `page.frame()` and handle the `null` case.

### Dropdowns
1. Locate a native dropdown using CSS.
2. Locate a native dropdown using XPath.
3. Select an option by value.
4. Select an option by label.
5. Select an option by index.
6. Print all dropdown option texts using `allTextContents()`.
7. Print each option using `count()` and `nth()` in a loop.
8. Validate a selected value using `toHaveValue()`.
9. Select multiple values from a native multi-select dropdown.
10. Identify a custom dropdown and automate it through its visible options.

## Final Quick Revision

| Topic | Remember |
|---|---|
| Hard assertion | `await expect(...)` |
| Soft assertion | `await expect.soft(...)` |
| Exact text | `toHaveText()` |
| Partial text | `toContainText()` |
| Single iframe | `page.frameLocator()` |
| Nested iframe | Chain `frameLocator()` |
| All frames | `page.frames()` |
| Find one frame | `page.frame()` |
| Main frame | `page.mainFrame()` |
| Native dropdown | `selectOption()` |
| Select by value | `{ value: "..." }` |
| Select by label | `{ label: "..." }` |
| Select by index | `{ index: 1 }` |
| Multiple selections | Array with a native `<select multiple>` |
| Validate selected value | `toHaveValue()` |
| Validate selected values | `toHaveValues()` |
