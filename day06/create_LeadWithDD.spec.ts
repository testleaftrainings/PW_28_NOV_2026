
import { test, expect } from "@playwright/test";

// Create a test to verify the Create Lead functionality
test("test to verify create lead", async ({ page }) => {

    // Navigate to the Leaftaps login page
    await page.goto("https://leaftaps.com/opentaps/control/login");

    // Locate the Username textbox using XPath and enter the username
    await page.locator("//input[@id='username']").fill("Demosalesmanager");

    // Locate the Password field using its associated label and enter the password
    await page.getByLabel("Password").fill("crmsfa");

    // Locate the Login button using its role and click it
    await page.getByRole("button", { name: "Login" }).click();

    // Locate the CRM/SFA text and click it
    await page.getByText("CRM/SFA").click();

    // Locate the Leads text exactly and click it
    await page.getByText("Leads", { exact: true }).click();

    // Locate the Create Lead link using its role and click it
    await page.getByRole("link", { name: "Create Lead" }).click();

    // Enter the Company Name
    await page.locator("#createLeadForm_companyName").fill("Testleaf");

    // Enter the First Name
    await page.locator("[id='createLeadForm_firstName']").fill("Vineeth");

    // Enter the Last Name
    await page.locator("[id='createLeadForm_lastName']").fill("Rajendran");

    // Select the Data Source dropdown option using its value
    await page.locator("#createLeadForm_dataSourceId")
        .selectOption({ value: "LEAD_PARTNER" });

    // Click the Submit button
    await page.locator("[name='submitButton']").click();

    // Verify that the created lead details are displayed
    await expect(page.getByText("Vineeth Rajendran")).toBeVisible();

});
