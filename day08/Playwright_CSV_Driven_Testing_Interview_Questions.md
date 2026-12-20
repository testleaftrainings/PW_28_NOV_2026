# Testleaf Trainings
# Playwright with TypeScript – CSV-Driven Testing
# Interview Questions and Answers

## Section 1: Fundamentals of Data-Driven Testing

### 1. What is data-driven testing?

Data-driven testing is an approach in which the same test logic is executed with multiple sets of input data. The data is maintained separately from the test script, for example in CSV, JSON, Excel, or a database.

### 2. Why do we use data-driven testing in automation?

It reduces duplicated scripts, separates test data from test logic, makes it easier to add scenarios, and supports testing multiple input combinations using a reusable flow.

### 3. What is CSV?

CSV stands for Comma-Separated Values. It is a plain-text format in which values are commonly separated by commas. The first row often contains column headers, and each following row represents a record.

### 4. What is the difference between test data and test logic?

Test data contains values used by a test, such as URL, username, and password. Test logic contains the actions and validations performed using those values.

### 5. Can the same Playwright test flow be used with multiple data records?

Yes. One approach is to read the data into an array and use a loop to register a separate Playwright test for each record.

### 6. What are common sources of external test data?

CSV files, JSON files, Excel workbooks, databases, APIs, and environment-specific configuration.

## Section 2: Node.js File Handling and CSV Parsing

### 7. Why do we import `fs` in a CSV-driven Playwright test?

The Node.js `fs` module provides file-system operations. In this example, it is used to read the CSV file.

### 8. What does `fs.readFileSync()` do?

It reads a file synchronously and returns its contents. When an encoding such as `utf-8` is supplied, the result is returned as text.

### 9. What is the purpose of `"utf-8"` in `readFileSync()`?

It specifies the character encoding used to decode the file contents into a string.

### 10. What is `csv-parse`?

It is a Node.js package that parses CSV text into structured JavaScript data, such as arrays or objects.

### 11. How do you install the CSV parser?

```bash
npm install csv-parse
```

### 12. Why do we import from `csv-parse/sync`?

The synchronous parser provides a `parse()` function that completes parsing before returning. It is straightforward for a small test-data file that must be loaded before test declarations are registered.

### 13. What does `parse()` do?

It converts CSV text into structured data based on the parser options.

### 14. What is the purpose of `columns: true`?

It tells the parser to use the first row as column names. Each data row is then represented as an object whose properties use those column names.

### 15. What happens if `columns: true` is not specified?

By default, the parser can return each row as an array of values rather than an object keyed by the header names.

### 16. What is the purpose of `skip_empty_lines: true`?

It instructs the parser to ignore empty lines in the CSV input.

### 17. Why should we use a CSV parser instead of `split(",")`?

CSV supports quoted fields, commas inside quoted values, and escaped quotes. Splitting each line on commas can incorrectly separate such fields. A CSV parser handles these rules.

### 18. What is the difference between synchronous and asynchronous file reading?

A synchronous read blocks the current execution until the file is read. An asynchronous read allows other work to proceed while the file operation completes and typically uses a callback or Promise-based API.

### 19. What is the meaning of `any` in TypeScript?

`any` disables most type checking for a value. It is convenient but can hide errors. A specific type or interface is preferable when the expected structure is known.

### 20. How can you define a type for a CSV login record?

```typescript
type LoginRecord = {
    url: string;
    username: string;
    password: string;
};
```

The parsed records can then be declared as `LoginRecord[]`. This provides compile-time type information; it does not validate CSV contents at runtime.

## Section 3: Arrays and Loops

### 21. What does `csvRecords.length` return?

It returns the number of elements in the parsed records array. If the CSV contains three data records, the length is three.

### 22. Why do we use a `for` loop?

The loop iterates through each parsed record so the test can use every set of input data.

### 23. Why does the loop start with `i = 0`?

JavaScript arrays use zero-based indexing. The first element is at index zero.

### 24. What does `i < csvRecords.length` mean?

It keeps the loop running while `i` is less than the total number of records. This prevents accessing an index beyond the end of the array.

### 25. What does `i++` do?

It increases the value of `i` by one after each loop iteration.

### 26. What does `csvRecords[i]` represent?

It represents the current record object at array index `i`.

### 27. What is the difference between `csvRecords[i]` and `csvRecords[i].username`?

`csvRecords[i]` returns the complete current record object. `csvRecords[i].username` accesses only the username property.

### 28. Why do we use `i + 1` in the test title?

The array index starts at zero, but numbering tests from one is easier to read. `i + 1` creates user-friendly test numbering.

## Section 4: Playwright Test Registration and Execution

### 29. What does the `test()` function do?

The `test()` function from Playwright Test declares and registers a test case.

### 30. Does the `for` loop execute browser actions immediately?

No. The loop runs while Playwright loads and evaluates the test file. It registers the test definitions. The callback containing browser actions runs later when Playwright executes each registered test.

### 31. What happens when the CSV contains two data records?

The loop calls `test()` twice, so two separate Playwright tests are registered.

### 32. Are tests created by the loop independent?

They are separate Playwright test cases and normally receive their own fixtures, including a separate `page`. However, they can still interfere with one another if they share external state, such as the same application account or duplicate business data.

### 33. What is the purpose of `{ page }` in the test callback?

`page` is a Playwright Test fixture representing a browser page. Playwright provides it to the test.

### 34. Can we use a different username for every test?

Yes. Store a username in each CSV record and access it using `csvRecords[i].username`.

### 35. Can the test title include the username?

Yes:

```typescript
test(`Create lead using ${csvRecords[i].username}`, async ({ page }) => {
    // Test steps
});
```

Avoid including sensitive credentials such as passwords in test titles or reports.

### 36. What happens if the CSV file contains no data records?

The parsed array has no records, so the loop registers no tests. A test-data validation step can help detect an unexpectedly empty data source.

## Section 5: Playwright Locators and Actions

### 37. Which locator is used for the username field in the example?

The example uses `page.locator()` with an XPath expression:

```typescript
page.locator("//input[@id='username']")
```

### 38. What is `getByLabel()` used for?

It locates a form control using its associated accessible label.

### 39. What is `getByRole()` used for?

It locates an element by its accessible role and, optionally, its accessible name.

### 40. What is the purpose of `{ exact: true }` in `getByText()`?

It requests an exact text match instead of a partial match.

### 41. What does `fill()` do?

It fills an input or textarea with the specified value, replacing the existing value.

### 42. What does `click()` do?

It performs a click action on the located element.

### 43. What are built-in Playwright locator methods?

Examples include `getByRole()`, `getByText()`, `getByLabel()`, `getByPlaceholder()`, `getByAltText()`, `getByTitle()`, and `getByTestId()`.

### 44. Why are assertions important in automation?

Assertions verify whether actual application behavior matches the expected result. Without assertions, a test may perform actions without confirming the intended outcome.

### 45. What does `toHaveText()` verify?

It verifies that the located element eventually has the expected text, retrying until the assertion passes or its timeout expires.

## Section 6: Practical and Scenario-Based Questions

### 46. You have five login records in a CSV file. How many tests can your loop register?

Five tests, assuming all five records are successfully parsed and the loop iterates over the entire array.

### 47. Your CSV has three records, but only two tests are registered. What would you investigate?

Check the CSV contents, parser configuration, header row, empty lines, and the actual value of `csvRecords.length`. Also check whether the test file is being loaded as expected.

### 48. The username value is `undefined`. What could be the reason?

The property name used in the test may not match the CSV header. For example, the CSV header might be `userName`, while the code accesses `username`.

### 49. The test reports that the CSV file cannot be found. What would you check?

Check the relative path and the working directory from which Playwright is launched. A relative path supplied to `readFileSync()` is resolved from the process's current working directory.

### 50. A CSV field contains a comma in the company name. Will a CSV parser handle it?

Yes, when the field follows CSV quoting rules:

```csv
companyName,firstName
"Testleaf, Chennai",Vineeth
```

The parser treats the quoted company name as one field.

### 51. You need to create a different lead for each login record. What would you change?

Add `companyName`, `firstName`, and `lastName` columns to the CSV and use the current record's values when filling the lead form.

### 52. How would you test invalid login credentials using CSV data?

Add a record containing invalid credentials and define the expected behavior for that scenario. Verify the application's error message or other expected response rather than continuing through the successful login flow.

### 53. Two tests create leads with the same details and one fails. What could be the issue?

The application may enforce unique values, or the tests may interfere with shared application data. Use unique test data for each record or design suitable cleanup and isolation.

### 54. How would you identify which CSV record caused a test failure?

Use descriptive test titles that identify the data scenario. Avoid exposing passwords or other sensitive information in test names and reports.

### 55. How would you make the entire Create Lead flow data-driven?

Include all variable inputs in the CSV, such as URL, username, password, company name, first name, and last name. Access each field from the current record.

### 56. Why should each test be independent?

Independent tests are easier to run in parallel, retry, debug, and maintain. A test should not require another test to execute first or leave the application in a particular state.

### 57. What would you do if one record has a missing username?

Validate the test data before using it. Decide whether the record is invalid and should be rejected, or whether it represents a negative test case with an expected application response.

### 58. Would you store real production passwords in a CSV committed to Git?

No. Real credentials should be stored in an approved secrets-management mechanism or secure environment configuration, not committed to source control.

### 59. Is CSV-driven testing limited to login scenarios?

No. It can be used for registration, search, checkout, form submission, lead creation, API testing, and many other workflows.

### 60. Can the same CSV data be used with a different browser?

Yes. The data source is independent of the browser. The test can run in configured browsers such as Chromium, Firefox, or WebKit, subject to the project's Playwright configuration.

## Section 7: Code-Based Questions

### 61. What is the output of `csvRecords.length` if the CSV has four data rows?

**Answer:** `4`.

### 62. What does `csvRecords[0].username` access?

**Answer:** The username value from the first parsed record.

### 63. What is wrong with this expression?

```typescript
csvRecords[i].user
```

**Answer:** It is only correct if the CSV header is named `user`. If the header is `username`, use `csvRecords[i].username`.

### 64. What is the purpose of this code?

```typescript
const csvData = fs.readFileSync("Data/login.csv", "utf-8");
```

**Answer:** It reads the CSV file as UTF-8 text and stores the content in `csvData`.

### 65. What is the output structure when `columns: true` is enabled?

**Answer:** The parser returns records as objects whose property names come from the CSV header row.

### 66. What is the purpose of this code?

```typescript
for (let i = 0; i < csvRecords.length; i++) {
    test(`Login test ${i + 1}`, async ({ page }) => {
        // Test steps
    });
}
```

**Answer:** It registers one separate Playwright test for each parsed CSV record.

### 67. How can you access the password from the third record?

**Answer:**

```typescript
csvRecords[2].password
```

Array indexing starts at zero, so index `2` refers to the third record.

### 68. How can you add an assertion after creating a lead?

**Answer:** Use an assertion that matches the application's result page. For example, if the first-name field is displayed using `#viewLead_firstName`:

```typescript
await expect(page.locator("#viewLead_firstName"))
    .toHaveText("Vineeth");
```

The locator and expected value must match the actual application behavior.

### 69. How can you make the CSV data type safer in TypeScript?

**Answer:** Define a type or interface for the record and declare the parsed data as an array of that type.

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

This adds compile-time type information. Runtime data validation is separate.

### 70. What is the main sequence of a CSV-driven Playwright test?

**Answer:**
1. Import the required modules.
2. Read the CSV file.
3. Parse the CSV content.
4. Iterate through the records.
5. Register a test for each record.
6. Access the current record's values.
7. Perform browser actions.
8. Assert the expected result.

## Section 8: Quick Revision Table

| Interview topic | Key point |
|---|---|
| Data-driven testing | Same test logic with multiple data sets. |
| CSV | Comma-Separated Values. |
| `fs` | Node.js file-system module. |
| `readFileSync()` | Reads a file synchronously. |
| `csv-parse/sync` | Synchronous CSV parser. |
| `columns: true` | Uses the first row as headers. |
| `skip_empty_lines` | Ignores empty lines. |
| `.length` | Number of parsed records. |
| `for` loop | Iterates through the records. |
| `csvRecords[i]` | Current record object. |
| `test()` | Registers a Playwright test. |
| `page` | Playwright page fixture. |
| `expect()` | Verifies expected behavior. |
| `getByRole()` | Locates by accessible role and name. |
| `getByLabel()` | Locates by associated label. |
| `fill()` | Fills an input or textarea. |
| `click()` | Performs a click action. |
| `toHaveText()` | Verifies expected text. |

## Section 9: Interview Preparation Checklist

Be ready to explain:
- What data-driven testing means and why it is useful.
- How a CSV file is structured.
- Why `fs` and `csv-parse` are used.
- The difference between reading and parsing a file.
- What `columns: true` and `skip_empty_lines: true` do.
- How JavaScript arrays and indexes work.
- How the `for` loop registers multiple tests.
- The difference between test registration and test execution.
- How to access the current record's values.
- How to add assertions to validate application behavior.
- How to handle missing or invalid test data.
- Why unique data and test independence matter.
- How to protect credentials and other sensitive test data.

### Final interview takeaway

A CSV-driven Playwright test separates test data from test logic. The CSV file stores the records, the parser converts them into JavaScript objects, and a loop registers a separate test for each record. Each test uses its record's values to perform browser actions and verify the expected application behavior.
