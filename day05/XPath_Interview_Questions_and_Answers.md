# XPath – Interview Questions and Answers

## Section 1 – XPath Fundamentals

### 1. What is XPath?
XPath stands for XML Path Language. It navigates an XML or HTML document and identifies elements using location, attributes, text, or relationships.

### 2. Why is XPath used in automation testing?
It helps locate elements when other locator strategies are unavailable or when elements must be identified through attributes, text, or DOM relationships.

### 3. What is the difference between `/` and `//`?
`/` represents a direct path step or starts an absolute path from the document root. `//` searches matching nodes at descendant levels.

### 4. What is absolute XPath?
It describes the complete path from the document root to an element. Example: `/html/body/div[1]/form/input`.

### 5. What is relative XPath?
It locates an element using matching conditions or relationships rather than a complete path from the root. Example: `//input[@id='username']`.

### 6. Differentiate absolute and relative XPath.
Absolute XPath starts at the root and depends on the full DOM hierarchy. Relative XPath commonly starts with `//` and uses attributes, text, or relationships. Relative XPath is often easier to maintain, but uniqueness and stability matter most.

### 7. Which XPath is generally preferred and why?
Relative XPath is generally preferred because it can be shorter and less dependent on the complete DOM structure.

### 8. Is `//input[@id='username']` absolute or relative?
Relative XPath.

### 9. Is `/html/body/div/form/input` absolute or relative?
Absolute XPath.

### 10. Does relative XPath always identify one element?
No. It may match multiple elements. Add conditions or verify uniqueness.

## Section 2 – Basic XPath

### 11. What are the five basic XPath types in this topic?
Attribute-based, text-based, partial attribute-based, partial text-based, and collection-based XPath.

### 12. What is attribute-based XPath?
It identifies an element using an attribute and its value. Example: `//input[@id='username']`.

### 13. Write an XPath for an input whose name is password.
```xpath
//input[@name='password']
```

### 14. Locate a button using its type attribute.
```xpath
//button[@type='submit']
```

### 15. What is text-based XPath?
It identifies an element using its text content. Example: `//button[text()='Login']`.

### 16. Locate a link with exact text Create Lead.
```xpath
//a[text()='Create Lead']
```

### 17. Attribute-based XPath vs text-based XPath?
Attribute-based XPath checks `id`, `name`, `class`, etc. Text-based XPath checks the element's text content.

### 18. What is partial attribute-based XPath?
It matches part of an attribute value, commonly using `contains()` or `starts-with()`. Example: `//input[contains(@id,'username')]`.

### 19. What does `contains()` do?
It checks whether an attribute value or text contains a specified substring.

```xpath
//input[contains(@id,'user')]
//a[contains(text(),'Create')]
```

### 20. What does `starts-with()` do?
It checks whether an attribute value begins with the specified text.

```xpath
//input[starts-with(@id,'createLeadForm_')]
```

### 21. What is partial text-based XPath?
It locates an element when only part of the visible text is known. Example: `//a[contains(text(),'Create')]`.

### 22. Difference between `text()` and `contains(text(),...)`?
`text()='Login'` checks for an exact text-node value. `contains(text(),'Log')` checks whether a direct text node contains the specified substring.

### 23. What is `normalize-space()`?
It trims leading/trailing whitespace and collapses repeated whitespace.

```xpath
//button[normalize-space()='Submit']
```

### 24. What is collection-based XPath?
It matches multiple elements and can use a position to select one. Example: `(//input[@type='text'])[1]`.

### 25. Are XPath indexes zero-based or one-based?
One-based. `[1]` selects the first match.

### 26. What does `last()` do?
It selects the last node in the current matching node set. Example: `//table//tr[last()]`.

### 27. Difference between XPath `[1]` and Playwright `.nth(0)`?
XPath `[1]` is one-based; Playwright `.nth(0)` is zero-based. Both select the first match.

### 28. How do you count matching elements in Playwright?
```ts
// Create a locator for text inputs
const inputs = page.locator("//input[@type='text']");

// Get the number of matches
const count = await inputs.count();
```

## Section 3 – Advanced XPath and DOM Relationships

### 29. What is an XPath axis?
An axis defines the direction XPath navigates from the current node, such as parent, child, ancestor, or sibling.

### 30. Name commonly used XPath axes.
`parent`, `child`, `ancestor`, `ancestor-or-self`, `descendant`, `following-sibling`, `preceding-sibling`, `following`, and `preceding`.

### 31. How do you locate a child from its parent?
Use `child::` or a direct child path.

```xpath
//div[@id='loginForm']/child::input
```

### 32. What is the short form of the child axis?
A direct `/` step.

```xpath
//div[@id='loginForm']/input
```

### 33. How do you locate a parent from its child?
Use `parent::` or `..`.

```xpath
//input[@id='username']/parent::div
```

### 34. What does `..` mean?
It selects the parent of the current context node.

### 35. How do you locate grandchildren from a grandparent?
Use two direct-child steps.

```xpath
//div[@id='page']/div[@id='formContainer']/input
```

### 36. Direct-child path vs `descendant::`?
A direct-child path follows one level at a time. `descendant::` can select nodes at any depth below the context node.

### 37. How do you locate a grandparent from a grandchild?
Move up two parent levels.

```xpath
//input[@id='username']/../../
```

### 38. What is a sibling in the DOM?
An element that shares the same direct parent with another element.

### 39. How do you locate a younger sibling from an elder sibling?
Use `following-sibling::` to select a later sibling.

```xpath
//label[text()='Username']/following-sibling::input
```

### 40. How do you locate an elder sibling from a younger sibling?
Use `preceding-sibling::` to select an earlier sibling.

```xpath
//input[@id='username']/preceding-sibling::label
```

### 41. `following-sibling::` vs `following::`?
`following-sibling::` selects later siblings with the same parent. `following::` selects later nodes in document order outside the current node's descendants; they need not share the same parent.

### 42. `preceding-sibling::` vs `preceding::`?
`preceding-sibling::` selects earlier siblings with the same parent. `preceding::` selects earlier nodes in document order, excluding ancestors.

### 43. What is a cousin element?
In this topic, cousins share a grandparent but have different direct parents. XPath has no dedicated `cousin::` axis.

### 44. How do you locate an elder cousin from a younger cousin?
Move up to the shared grandparent, then down through the elder cousin's parent branch.

```xpath
//span[@id='youngerCousin']/../../section[@id='branchA']//span[@id='elderCousin']
```

### 45. How do you locate a younger cousin from an elder cousin?
Move up to the shared grandparent, then down through the younger cousin's parent branch.

```xpath
//span[@id='elderCousin']/../../section[@id='branchB']//span[@id='youngerCousin']
```

### 46. Are elder/younger sibling and cousin official XPath axes?
No. They are descriptive DOM relationship terms. XPath provides axes such as `preceding-sibling`, `following-sibling`, `parent`, and `ancestor`.

### 47. `parent::` vs `ancestor::`?
`parent::` selects only the direct parent. `ancestor::` can select ancestors at any higher level.

### 48. `child::` vs `descendant::`?
`child::` selects direct children only. `descendant::` selects children and all deeper descendants.

## Section 4 – Playwright with XPath

### 49. How do you use XPath in Playwright?
Use `page.locator()`.

```ts
// Locate and fill the username field
await page.locator("//input[@id='username']").fill("admin");
```

### 50. Is XPath mandatory in Playwright?
No. Playwright also supports user-facing locators such as `getByRole()`, `getByLabel()`, `getByText()`, and `getByPlaceholder()`.

### 51. Click a button using XPath.
```ts
// Locate and click the Submit button
await page.locator("//button[@type='submit']").click();
```

### 52. Select the second match using XPath.
```ts
// XPath positions start at one
await page.locator("(//input[@type='text'])[2]").fill("Second value");
```

### 53. Select the second match using Playwright `nth()`.
```ts
// Playwright nth indexes start at zero
await page.locator("//input[@type='text']").nth(1).fill("Second value");
```

### 54. How do you check how many elements match?
Use `count()`.

```ts
// Create a locator for buttons
const buttons = page.locator("//button");

// Count matching buttons
const count = await buttons.count();

// Print the result
console.log(count);
```

### 55. What causes a strict mode violation?
An action that expects one element may fail when its locator matches multiple elements.

### 56. How do you resolve multiple matches?
Make the locator more specific using stable attributes, text, or relationships. Use `.first()`, `.last()`, or `.nth()` only when order is meaningful and verified.

### 57. Why should absolute XPath generally be avoided?
It depends on the full DOM path and may break when the page hierarchy changes.

### 58. What should you verify before using relationship-based XPath?
Inspect the actual DOM hierarchy and verify that the expression selects the intended element uniquely.

## Section 5 – Practical and Scenario-Based Questions

### 59. Write an attribute XPath for the username field.
```xpath
//input[@id='username']
```

### 60. Write a text XPath for a link named Leads.
```xpath
//a[text()='Leads']
```

### 61. Write a partial attribute XPath for an ID starting with `createLeadForm_`.
```xpath
//input[starts-with(@id,'createLeadForm_')]
```

### 62. Write a partial text XPath for a link containing Create.
```xpath
//a[contains(text(),'Create')]
```

### 63. Select the last row in a table.
```xpath
//table//tr[last()]
```

### 64. A label and textbox share the same parent. Locate the textbox from the label.
```xpath
//label[text()='Username']/following-sibling::input
```

### 65. A textbox has a stable ID, but its parent has no ID. Locate the parent.
```xpath
//input[@id='username']/..
```

### 66. Locate all inputs inside a particular form.
```xpath
//form[@id='loginForm']//input
```

### 67. Select the third row in a table.
```xpath
//table//tr[3]
```

### 68. Locate a button whose text may contain extra whitespace.
```xpath
//button[normalize-space()='Submit']
```

### 69. Locate an element whose text is nested inside child elements.
```xpath
//a[contains(.,'Create Lead')]
```

### 70. A locator matches five elements. What would you do?
Inspect the matches, then add a stable attribute, text condition, or relationship to identify the intended element. Use an index only if position is meaningful and stable.

## Quick Interview Revision

| Topic | Key point |
|---|---|
| Absolute XPath | Complete path from document root |
| Relative XPath | Uses matching conditions or relationships |
| Attribute XPath | `@attribute` |
| Text XPath | `text()` |
| Partial attribute | `contains(@attribute,...)` or `starts-with()` |
| Partial text | `contains(text(),...)` |
| Collection XPath | Multiple matches; positional selection |
| Parent | `parent::` or `..` |
| Child | `child::` or `/` |
| Descendant | `descendant::` or `//` |
| Elder to younger sibling | `following-sibling::` |
| Younger to elder sibling | `preceding-sibling::` |
| XPath index | Starts at 1 |
| Playwright `.nth()` | Starts at 0 |
| Cousin relationship | Navigate through a shared ancestor |

## Candidate Practice
1. Create a sample DOM with a parent, children, grandchildren, siblings, and cousins.
2. Write one expression for each of the five basic XPath types.
3. Write one expression for each of the eight advanced relationships.
4. Run the expressions in Playwright using `page.locator()`.
5. Use `.count()` to check the number of matches.
6. Explain why each expression is absolute or relative and why its axis is appropriate.
