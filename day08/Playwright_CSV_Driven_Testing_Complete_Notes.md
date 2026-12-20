# Testleaf Trainings
# Playwright with TypeScript – CSV-Driven Testing

## 1. Learning Objectives

By the end of these notes, learners should be able to:
- Explain data-driven testing and its benefits.
- Understand CSV structure and headers.
- Read a CSV file using Node.js `fs`.
- Parse CSV text using `csv-parse/sync`.
- Explain `columns: true` and `skip_empty_lines: true`.
- Register separate Playwright tests using a `for` loop.
- Access each CSV record and use its values in browser actions.
- Distinguish test registration from test execution.
- Apply assertions and troubleshoot common data-driven test failures.

## 2. What Is Data-Driven Testing?

Data-driven testing is an approach in which the same test logic is executed with multiple sets of input data. Test data is stored separately from the automation script, for example in CSV, JSON, Excel, a database, or an API.

Example: the same login flow can be tested using different usernames and passwords without duplicating the browser steps.

Benefits:
- Reduces duplicated test code.
- Separates test data from test logic.
- Makes it easier to add or update test records.
- Supports positive, negative, boundary, and other scenarios when suitable data is provided.

Data-driven testing does not automatically provide good coverage; the records must represent meaningful scenarios.

## 3. What Is a CSV File?

CSV means **Comma-Separated Values**. It is a plain-text format in which each line generally represents a record and commas separate fields.

Example: `Data/login.csv`

```csv
url,username,password
https://leaftaps.com/opentaps/control/main,Demosalesmanager,crmsfa
https://leaftaps.com/opentaps/control/main,Democsr,crmsfa
```

- The first row contains column headers.
- Each following row contains one data record.
- The comma is the default delimiter.
- The file commonly uses the `.csv` extension.

A field containing a comma can be enclosed in double quotes:

```csv
companyName,firstName
"Testleaf, Chennai",Vineeth
```

Use a CSV parser instead of manually splitting lines on commas because CSV supports quoted fields and escaped quotes.

## 4. Packages and Modules

```typescript
import { test, expect } from "@playwright/test";
import fs from "fs";
import { parse } from "csv-parse/sync";
```

| Import | Purpose |
|---|---|
| `test` | Registers Playwright tests. |
| `expect` | Provides Playwright Test assertions. |
| `fs` | Node.js file-system module used to read the CSV. |
| `parse` | Converts CSV text into structured JavaScript data. |

Install the parser:

```bash
npm install csv-parse
```

The synchronous parser is convenient for a small test-data file that must be loaded before test declarations are registered.

## 5. Reading the CSV File

```typescript
const csvData = fs.readFileSync("Data/login.csv", "utf-8");
```

- `readFileSync()` reads the file synchronously.
- `"Data/login.csv"` is the file path.
- `"utf-8"` specifies the text encoding.
- The returned text is stored in `csvData`.

A synchronous operation completes before the next statement executes. The CSV text is therefore available before parsing begins.

**Path note:** A relative path passed to `readFileSync()` is resolved from the Node.js process's current working directory, not automatically from the test file's directory. Check the path from the directory where Playwright is launched.

## 6. Parsing CSV Data

```typescript
const csvRecords: any[] = parse(csvData, {
    columns: true,
    skip_empty_lines: true
});
```

`parse()` converts the CSV text into JavaScript data.

### `columns: true`

This option tells the parser to use the first row as object property names. Each data row becomes an object.

For the sample CSV, the result is conceptually:

```typescript
[
    {
        url: "https://leaftaps.com/opentaps/control/main",
        username: "Demosalesmanager",
        password: "crmsfa"
    },
    {
        url: "https://leaftaps.com/opentaps/control/main",
        username: "Democsr",
        password: "crmsfa"
    }
]
```

Without this option, rows can be returned as arrays of values rather than objects keyed by headers.

### `skip_empty_lines: true`

This option tells the parser to ignore empty lines in the CSV file.

### Understanding `any`

`any` allows TypeScript to accept values without checking their exact structure. It is convenient for a quick demonstration but reduces type safety.

A typed alternative is:

```typescript
type LoginRecord = {
    url: string;
    username: string;
    password: string;
};

const csvRecords: LoginRecord[] = parse(csvData, {
    columns: true,
    skip_empty_lines: true
});
```

This provides compile-time type information; it does not validate the CSV values at runtime.

## 7. Understanding the `for` Loop

```typescript
for (let i = 0; i < csvRecords.length; i++) {
    // Test declaration
}
```

| Part | Explanation |
|---|---|
| `let i = 0` | Starts the index at zero. |
| `i < csvRecords.length` | Continues while the index is smaller than the number of records. |
| `i++` | Increases the index by one after each iteration. |

JavaScript arrays use zero-based indexing:
- First record: `csvRecords[0]`
- Second record: `csvRecords[1]`
- Third record: `csvRecords[2]`

`csvRecords.length` returns the number of parsed records.

## 8. Dynamically Registering Playwright Tests

```typescript
for (let i = 0; i < csvRecords.length; i++) {
    test(`Test to create lead ${i + 1}`, async ({ page }) => {
        // Test steps
    });
}
```

Each loop iteration calls `test()` and registers a separate Playwright test. If there are two records, the registered tests are:
1. `Test to create lead 1`
2. `Test to create lead 2`

### Test registration vs test execution

The `for` loop runs while Playwright loads and evaluates the test file. During this stage, Playwright registers the test definitions.

The browser actions inside the callback run later, when Playwright executes each registered test. The loop does not immediately open a browser and run all the actions as it iterates.

Each test receives its own `page` fixture from Playwright Test.

## 9. Accessing the Current CSV Record

```typescript
await page.goto(csvRecords[i].url);

await page.locator("//input[@id='username']")
    .fill(csvRecords[i].username);

await page.getByLabel("Password")
    .fill(csvRecords[i].password);
```

| Expression | Meaning |
|---|---|
| `csvRecords[i]` | Current record object |
| `csvRecords[i].url` | URL in the current record |
| `csvRecords[i].username` | Username in the current record |
| `csvRecords[i].password` | Password in the current record |

The property names used in the code must match the CSV header names. For example, `userName` and `username` are different property names.

## 10. Complete CSV-Driven Create Lead Example

### CSV file: `Data/login.csv`

```csv
url,username,password
https://leaftaps.com/opentaps/control/main,Demosalesmanager,crmsfa
https://leaftaps.com/opentaps/control/main,Democsr,crmsfa
```

### Playwright test

```typescript
// Import the test and expect functions from Playwright Test.
import { test, expect } from "@playwright/test";

// Import the Node.js file-system module.
import fs from "fs";

// Import the synchronous CSV parser.
import { parse } from "csv-parse/sync";

// Read the CSV file as UTF-8 text.
const csvData = fs.readFileSync("Data/login.csv", "utf-8");

// Parse the CSV text into an array of objects using the header row.
const csvRecords: any[] = parse(csvData, {
    columns: true,
    skip_empty_lines: true
});

// Iterate through every record in the parsed CSV array.
for (let i = 0; i < csvRecords.length; i++) {

    // Register a separate Playwright test for the current CSV record.
    test(`Test to create lead ${i + 1}`, async ({ page }) => {

        // Navigate to the login URL from the current CSV record.
        await page.goto(csvRecords[i].url);

        // Enter the username from the current CSV record.
        await page.locator("//input[@id='username']")
            .fill(csvRecords[i].username);

        // Enter the password from the current CSV record.
        await page.getByLabel("Password")
            .fill(csvRecords[i].password);

        // Click the Login button.
        await page.getByRole("button", { name: "Login" }).click();

        // Click the CRM/SFA link.
        await page.getByText("CRM/SFA").click();

        // Click the Leads link using an exact text match.
        await page.getByText("Leads", { exact: true }).click();

        // Click the Create Lead link.
        await page.getByRole("link", { name: "Create Lead" }).click();

        // Enter the company name.
        await page.locator("#createLeadForm_companyName").fill("Testleaf");

        // Enter the first name.
        await page.locator("#createLeadForm_firstName").fill("Vineeth");

        // Enter the last name.
        await page.locator("#createLeadForm_lastName").fill("Rajendran");

        // Click the Submit button.
        await page.locator("[name='submitButton']").click();

        // Verify the created lead's first name on the result page.
        await expect(page.locator("#viewLead_firstName")).toHaveText("Vineeth");

    });
}
```

**Application-specific note:** The assertion assumes the result page exposes the first name through `#viewLead_firstName`. Confirm the locator against the application. In this example, login data is data-driven, but the lead details are hard-coded.

## 11. Playwright Locators Used

The CSV-driven approach is independent of the locator strategy. The same test can use different Playwright locators.

| Locator | Example | Purpose |
|---|---|---|
| `locator()` | `page.locator("//input[@id='username']")` | Locates an element using CSS or XPath. |
| `getByLabel()` | `page.getByLabel("Password")` | Locates a form control using its associated label. |
| `getByRole()` | `page.getByRole("button", { name: "Login" })` | Locates by accessible role and name. |
| `getByText()` | `page.getByText("Leads", { exact: true })` | Locates an element by text. |

Common methods:
- `fill()` enters text into an input or textarea.
- `click()` clicks an element.
- `toHaveText()` verifies expected text through an assertion.

Playwright built-in locators include `getByRole()`, `getByText()`, `getByLabel()`, `getByPlaceholder()`, `getByAltText()`, `getByTitle()`, and `getByTestId()`.

Prefer user-facing locators such as role and label when they accurately identify the intended element. CSS and XPath remain available when needed.

## 12. Assertions and Validation

Import `expect` from `@playwright/test` to verify application behavior.

```typescript
await expect(page.locator("#viewLead_firstName")).toHaveText("Vineeth");
```

This assertion checks that the element eventually displays the expected text, retrying until it passes or the configured assertion timeout expires.

A test should verify its expected outcome rather than only performing clicks and data entry. Possible checks include:
- Verify the expected page or dashboard after login.
- Verify that the Create Lead page opens.
- Verify that submitted lead details appear on the result page.
- Verify an appropriate error message for invalid credentials.

Use assertions that match the application's actual behavior.

## 13. Making the Entire Flow Data-Driven

The current CSV contains login information only. Lead details are hard-coded.

To make the whole flow data-driven, add more columns:

```csv
url,username,password,companyName,firstName,lastName
https://leaftaps.com/opentaps/control/main,Demosalesmanager,crmsfa,Testleaf,Vineeth,Rajendran
https://leaftaps.com/opentaps/control/main,Democsr,crmsfa,Testleaf,Arun,Kumar
```

Then access the values using:

```typescript
csvRecords[i].companyName
csvRecords[i].firstName
csvRecords[i].lastName
```

For example:

```typescript
await page.locator("#createLeadForm_companyName")
    .fill(csvRecords[i].companyName);

await page.locator("#createLeadForm_firstName")
    .fill(csvRecords[i].firstName);

await page.locator("#createLeadForm_lastName")
    .fill(csvRecords[i].lastName);
```

Now both login information and lead information are data-driven.

## 14. Best Practices

1. Keep test data separate from test scripts.
2. Use meaningful CSV header names.
3. Ensure CSV headers match the property names used in the test.
4. Keep test data valid and representative of the scenarios being tested.
5. Add assertions to verify expected results.
6. Avoid hard-coding values that should vary between records.
7. Use clear test names so each data record can be identified in reports.
8. Use a typed data structure instead of `any` when practical.
9. Keep real credentials out of source control.
10. Do not commit passwords, tokens, or production credentials to a public repository.
11. Confirm the file path works from the directory used to run Playwright.
12. Use a CSV parser instead of manually splitting CSV lines on commas.
13. Keep each test independent and avoid relying on execution order.
14. Use unique lead data if the application does not permit duplicate records.

## 15. Common Errors and Troubleshooting

| Problem | Possible reason | What to check |
|---|---|---|
| CSV file not found | Incorrect relative path | Confirm the path and process working directory. |
| Cannot find `csv-parse/sync` | Package is not installed | Run `npm install csv-parse`. |
| Username is `undefined` | Header/property mismatch | Compare the header with `csvRecords[i].username`. |
| No tests are registered | Parsed array is empty | Check CSV contents and parser options. |
| Unexpected number of tests | Blank or extra rows | Inspect the CSV and `skip_empty_lines`. |
| Login fails | Invalid credentials or URL | Check the data record and application response. |
| Lead assertion fails | Incorrect locator or unexpected result | Inspect the result page and expected text. |
| TypeScript type issue | Data structure is not typed clearly | Add an appropriate TypeScript type. |

## 16. Classroom Practice Tasks

1. Create a CSV file with three different login records.
2. Read the CSV file using `fs.readFileSync()`.
3. Parse the CSV using `csv-parse/sync`.
4. Print the number of parsed records using `.length`.
5. Use a `for` loop to register one test for every record.
6. Display the username in each test title.
7. Add company name, first name, and last name to the CSV.
8. Update the Create Lead test to read all lead details from the CSV.
9. Add an assertion to verify the created lead.
10. Add a negative login record and verify the expected error behavior.

## 17. Quick Revision

| Term | Quick explanation |
|---|---|
| Data-driven testing | Running test logic with multiple input records. |
| CSV | Comma-Separated Values file. |
| `fs` | Node.js file-system module. |
| `readFileSync()` | Reads a file synchronously. |
| `parse()` | Converts CSV text into structured data. |
| `columns: true` | Uses the first row as object property names. |
| `skip_empty_lines: true` | Skips empty CSV lines. |
| `length` | Number of records in the array. |
| `for` loop | Iterates through records. |
| `csvRecords[i]` | Accesses the current record. |
| `test()` | Registers a Playwright test. |
| `expect()` | Verifies expected application behavior. |

### Key sequence to remember

**Read CSV → Parse CSV → Iterate records → Register tests → Access record values → Perform actions → Assert results**
