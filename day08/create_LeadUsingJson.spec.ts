
// Import the test and expect functions from Playwright Test.
import { test, expect } from "@playwright/test";

// Import the login test data from the JSON file.
import LoginData from "../../Data/LoginData.json";

// Iterate through each object in the JSON array.
for (let i = 0; i < LoginData.length; i++) {

    // Create a separate test for each JSON record.
    test(`Test to create lead ${i + 1}`, async ({ page }) => {

        // Navigate to the URL from the current JSON object.
        await page.goto(LoginData[i].url);

        // Enter the username from the current JSON object.
        await page.locator("//input[@id='username']")
            .fill(LoginData[i].username);

        // Enter the password from the current JSON object.
        await page.getByLabel("Password")
            .fill(LoginData[i].password);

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

        // Verify the created lead's first name.
        await expect(page.locator("#viewLead_firstName"))
            .toHaveText("Vineeth");

    });
}