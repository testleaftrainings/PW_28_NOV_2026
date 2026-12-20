
// Import the test and expect functions from Playwright Test.
import { test, expect } from "@playwright/test";

// Import the file system module.
import fs from "fs";

// Import the CSV parser.
import { parse } from "csv-parse/sync";

// Read the CSV file synchronously.
const csvData = fs.readFileSync("Data/login.csv", "utf-8");

// Convert the CSV content into JavaScript objects.
const csvRecords: any[] = parse(csvData, {
    columns: true,
    skip_empty_lines: true
});

// Iterate through each CSV record.
for (let i = 0; i < csvRecords.length; i++) {

    // Create a separate test for each CSV record.
    test(`Test to create lead ${i + 1}`, async ({ page }) => {

        // Navigate to the URL from the current CSV record.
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

        // Click the Leads link.
        await page.getByText("Leads", { exact: true }).click();

        // Click the Create Lead link.
        await page.getByRole("link", { name: "Create Lead" }).click();

        // Enter the company name.
        await page.locator("#createLeadForm_companyName")
            .fill("Testleaf");

        // Enter the first name.
        await page.locator("#createLeadForm_firstName")
            .fill("Vineeth");

        // Enter the last name.
        await page.locator("#createLeadForm_lastName")
            .fill("Rajendran");

        // Click the Submit button.
        await page.locator("[name='submitButton']").click();

        // Verify that the lead creation page displays the expected name.
        await expect(page.locator("#viewLead_firstName"))
            .toHaveText("Vineeth");

    });

}
