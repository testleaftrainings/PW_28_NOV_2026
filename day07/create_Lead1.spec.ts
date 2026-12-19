import { test, expect } from "@playwright/test";

// Reuse the previously saved authenticated browser state.
test.use({ storageState: "SSData/login_leaftaps.json" });

// Create a test to verify the Create Lead functionality.
test("test to verify create lead", async ({ page }) => {

    // Navigate directly to the application landing page.
    await page.goto("https://leaftaps.com/opentaps/control/main");

    // Locate the CRM/SFA text and click it.
    await page.getByText("CRM/SFA").click();

    // Locate the Leads text exactly and click it.
    await page.getByText("Leads", { exact: true }).click();

    // Locate the Create Lead link and click it.
    await page.getByRole("link", { name: "Create Lead" }).click();

    // Enter the Company Name.
    await page.locator("#createLeadForm_companyName").fill("Testleaf");

    // Enter the First Name.
    await page.locator("#createLeadForm_firstName").fill("Vineeth");

    // Enter the Last Name.
    await page.locator("#createLeadForm_lastName").fill("Rajendran");

    // Click the Submit button.
    await page.locator("[name='submitButton']").click();

    // Verify that the created lead's first name is displayed.
    await expect(page.locator("#viewLead_firstName_sp")).toHaveText("Vineeth");

    // Verify that the created lead's last name is displayed.
    await expect(page.locator("#viewLead_lastName_sp")).toHaveText("Rajendran");

});

