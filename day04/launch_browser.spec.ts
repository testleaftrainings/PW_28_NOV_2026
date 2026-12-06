
// ======================================================
// PLAYWRIGHT AND PLAYWRIGHT TEST
// ======================================================

// Import the test function and Chromium browser from Playwright Test.
import test, { chromium } from "@playwright/test";


// ------------------------------------------------------
// 1. TEST DECLARATION
// ------------------------------------------------------

// Declare a test case using the Playwright Test method.
test("Test to verify browser function", async ({ page }) => {

    // --------------------------------------------------
    // 2. LAUNCH APPLICATION
    // --------------------------------------------------

    // Navigate to the Leaftaps application URL.
    await page.goto("https://leaftaps.com/opentaps/control/main");


    // --------------------------------------------------
    // 3. ENTER USERNAME
    // --------------------------------------------------

    // Locate the username textbox using its accessible role and name.
    await page.getByRole("textbox", { name: "Username" }).fill("Demosalesmanager");


    // --------------------------------------------------
    // 4. ENTER PASSWORD
    // --------------------------------------------------

    // Locate the password field using its associated label.
    await page.getByLabel("Password").fill("crmsfa");


    // --------------------------------------------------
    // 5. CLICK LOGIN BUTTON
    // --------------------------------------------------

    // Locate and click the Login button.
    await page.getByRole("button", { name: "Login" }).click();


    // --------------------------------------------------
    // 6. NAVIGATE TO CRM/SFA
    // --------------------------------------------------

    // Locate and click the CRM/SFA link.
    await page.getByText("CRM/SFA").click();


    // --------------------------------------------------
    // 7. NAVIGATE TO LEADS
    // --------------------------------------------------

    // Locate the exact text Leads and click it.
    await page.getByText("Leads", { exact: true }).click();


    // --------------------------------------------------
    // 8. WAIT
    // --------------------------------------------------

    // Wait for five seconds (fixed wait used here for demonstration).
    await page.waitForTimeout(5000);

});
