
import { test, expect } from "@playwright/test";

// Create a test to verify Playwright assertions
test("Test to verify assertions", async ({ page }) => {

    // Load the Leaftaps application
    await page.goto("https://leaftaps.com/opentaps/control/main");

    // Perform a soft assertion to validate the page title
    await expect.soft(page).toHaveTitle(
        "Leaftaps - TestLeaf Automation",
        { timeout: 10000 }
    );

    // Perform a hard assertion to validate the URL
    await expect(page).toHaveURL(/opentaps/);

    // Locate the Username textbox using its role and accessible name
    const usernameField = page.getByRole("textbox", {
        name: "Username"
    });

    // Verify that the Username textbox is visible
    await expect(usernameField).toBeVisible();

    // Locate the Username label using XPath
    const usernameLabel = page.locator("//label[text()='Username']");

    // Verify the exact text of the Username label
    await expect(usernameLabel).toHaveText("Username");

    // Print a completion message
    console.log("Code Completed");

});
