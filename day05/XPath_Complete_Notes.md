# XPath – Complete Notes

## 1. What is XPath?
XPath (XML Path Language) is used to locate elements in HTML or XML documents. In Playwright, use it with `page.locator()`.

```ts
// Locate the username field using XPath
await page.locator("//input[@id='username']").fill("admin");
```

## 2. Absolute XPath vs Relative XPath

### Absolute XPath
An absolute XPath describes the complete path from the document root to the element.

```xpath
/html/body/div[1]/form/div[2]/input
```

- Starts with `/`.
- Describes the full hierarchy.
- Often long and tightly coupled to the DOM.
- Can break when the page structure changes.

### Relative XPath
A relative XPath locates an element using conditions or relationships instead of describing the complete path from the root.

```xpath
//input[@id='username']
```

- Commonly starts with `//`.
- Can use attributes, text, or DOM relationships.
- Usually shorter and easier to maintain.
- Must still identify the intended element uniquely.

| Absolute XPath | Relative XPath |
|---|---|
| Starts from the document root. | Starts from a matching context or searches descendants. |
| Describes the complete path. | Uses conditions or relationships. |
| Often brittle when DOM structure changes. | Can be more maintainable. |

## 3. Types of Relative XPath
For this learning material, relative XPath is divided into:
1. Basic XPath
2. Advanced XPath

# Part A – Basic XPath

## 4. Attribute-Based XPath
Locates an element using an attribute such as `id`, `name`, `class`, `type`, or `placeholder`.

**Syntax:** `//tagname[@attribute='value']`

```xpath
//input[@id='username']
//input[@name='password']
//button[@type='submit']
//input[@placeholder='Enter your email']
```

```ts
// Fill the username field located by its ID
await page.locator("//input[@id='username']").fill("admin");
```

Use this when the attribute is stable and distinctive.

## 5. Text-Based XPath
Locates an element using its text content.

**Syntax:** `//tagname[text()='Exact text']`

```xpath
//a[text()='Login']
//button[text()='Submit']
//h2[text()='Create Lead']
```

```ts
// Click the link with the exact text Login
await page.locator("//a[text()='Login']").click();
```

For whitespace normalization:
```xpath
//button[normalize-space()='Submit']
```

## 6. Partial Attribute-Based XPath
Locates an element when only part of an attribute value is known.

- `contains()` checks whether an attribute contains text.
- `starts-with()` checks whether an attribute begins with text.

```xpath
//input[contains(@id,'username')]
//input[starts-with(@id,'createLeadForm_')]
//button[contains(@class,'submit')]
```

```ts
// Fill an input whose ID contains username
await page.locator("//input[contains(@id,'username')]").fill("admin");
```

## 7. Partial Text-Based XPath
Locates an element when only part of its text is known.

```xpath
//a[contains(text(),'Create')]
//button[contains(text(),'Submit')]
//span[contains(text(),'Welcome')]
```

For nested text, `.` checks the element's string value:
```xpath
//a[contains(.,'Create Lead')]
```

## 8. Collection-Based XPath
Used when an XPath matches multiple elements. An index or position can select one item.

```xpath
//input
//table//tr
(//input[@type='text'])[1]
//table//tr[2]
//table//tr[last()]
```

XPath positions are **1-based**: `[1]` is the first match and `[2]` is the second.

```ts
// Count all text input fields
const count = await page.locator("//input[@type='text']").count();

// Fill the first matching text input using XPath indexing
await page.locator("(//input[@type='text'])[1]").fill("Vineeth");

// Fill the first matching input using Playwright's zero-based nth index
await page.locator("//input[@type='text']").nth(0).fill("Vineeth");
```

Remember: XPath `[1]` is one-based; Playwright `.nth(0)` is zero-based.

# Part B – Advanced XPath

## 9. XPath Axes
Axes describe the direction XPath navigates from the current node.

| Axis | Meaning |
|---|---|
| `parent::` | Direct parent |
| `child::` | Direct children |
| `ancestor::` | Ancestors at any level |
| `ancestor-or-self::` | Ancestors and current node |
| `descendant::` | Descendants at any level |
| `following-sibling::` | Later siblings |
| `preceding-sibling::` | Earlier siblings |
| `following::` | Later nodes in document order, excluding descendants |
| `preceding::` | Earlier nodes in document order, excluding ancestors |

Note: grandchild, elder/younger sibling, and cousin are descriptive DOM relationship terms, not separate XPath axes.

## 10. Parent to Child
Start from a parent and locate a direct child.

Example DOM:
```html
<div id="loginForm">
  <input id="username">
  <input id="password">
</div>
```

```xpath
//div[@id='loginForm']/child::input
//div[@id='loginForm']/input
//div[@id='loginForm']/child::input[@id='username']
```

## 11. Child to Parent
Start from a child and move to its direct parent using `parent::` or `..`.

```xpath
//input[@id='username']/parent::div
//input[@id='username']/..
```

## 12. Grandparent to Grandchildren
Move down two direct-child levels.

Example DOM:
```html
<div id="page">
  <div id="formContainer">
    <input id="username">
    <input id="password">
  </div>
</div>
```

```xpath
//div[@id='page']/div[@id='formContainer']/input
```

This selects inputs that are grandchildren of `div#page`.

Alternative:
```xpath
//div[@id='page']/descendant::input
```
This selects descendants at any depth, not only grandchildren.

## 13. Grandchildren to Grandparent
Move up two parent levels.

```xpath
//input[@id='username']/../../
```

Equivalent explicit axes:
```xpath
//input[@id='username']/parent::div/parent::div
```

## 14. Elder Sibling to Younger Sibling
Here, elder means earlier in document order and younger means later. Use `following-sibling::`.

Example DOM:
```html
<div>
  <label>Username</label>
  <input id="username">
  <button>Submit</button>
</div>
```

```xpath
//label[text()='Username']/following-sibling::input
```

## 15. Younger Sibling to Elder Sibling
Use `preceding-sibling::` to move from a later sibling to an earlier sibling.

```xpath
//input[@id='username']/preceding-sibling::label
```

## 16. Younger Cousin to Elder Cousin
For this guide, cousins share a grandparent but have different direct parents. The younger cousin appears later in document order.

Example DOM:
```html
<div id="group">
  <section id="branchA">
    <span id="elderCousin">A</span>
  </section>
  <section id="branchB">
    <span id="youngerCousin">B</span>
  </section>
</div>
```

From the younger cousin, move up twice to the shared grandparent, then down the elder cousin's branch:

```xpath
//span[@id='youngerCousin']/../../section[@id='branchA']//span[@id='elderCousin']
```

## 17. Elder Cousin to Younger Cousin
From the elder cousin, move up twice to the shared grandparent, then down the younger cousin's branch:

```xpath
//span[@id='elderCousin']/../../section[@id='branchB']//span[@id='youngerCousin']
```

There is no dedicated `cousin::` XPath axis. Cousin relationships are expressed by navigating through a shared ancestor.

## 18. Quick Revision – Basic XPath

| Type | Example |
|---|---|
| Attribute | `//input[@id='username']` |
| Exact text | `//button[text()='Login']` |
| Partial attribute | `//input[contains(@id,'user')]` |
| Partial text | `//a[contains(text(),'Create')]` |
| Collection | `(//input[@type='text'])[1]` |

## 19. Quick Revision – Advanced XPath

| Relationship | Example |
|---|---|
| Parent to child | `//div[@id='loginForm']/child::input` |
| Child to parent | `//input[@id='username']/parent::div` |
| Grandparent to grandchildren | `//div[@id='page']/div[@id='formContainer']/input` |
| Grandchildren to grandparent | `//input[@id='username']/../../` |
| Elder sibling to younger sibling | `//label/following-sibling::input` |
| Younger sibling to elder sibling | `//input/preceding-sibling::label` |
| Younger cousin to elder cousin | `//span[@id='youngerCousin']/../../section[@id='branchA']//span[@id='elderCousin']` |
| Elder cousin to younger cousin | `//span[@id='elderCousin']/../../section[@id='branchB']//span[@id='youngerCousin']` |

## 20. XPath Best Practices in Playwright
1. Prefer `getByRole()`, `getByLabel()`, and other user-facing locators when reliable.
2. If XPath is needed, prefer short relative expressions based on stable attributes.
3. Avoid absolute XPath for routine automation because it depends on the full DOM path.
4. Avoid unstable dynamic IDs or classes unless their stability is confirmed.
5. Verify that the locator matches the intended element uniquely.
6. Use `.count()` to inspect the number of matches.
7. Use `.first()`, `.last()`, or `.nth()` only when the order is meaningful and verified.
8. Remember XPath indexing is one-based; Playwright `.nth()` is zero-based.
9. Validate relationship-based XPath against the actual DOM.

```ts
// Create a locator for the Submit button
const submitButton = page.locator("//button[@type='submit']");

// Count how many elements match the XPath
const matchCount = await submitButton.count();

// Click only when exactly one element matches
if (matchCount === 1) {
  await submitButton.click();
}
```
