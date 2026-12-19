
import { test, expect } from "@playwright/test";

// Create a test to handle a newly opened browser window.
test("Test to handle windows", async ({ page, context }) => {

    // Navigate to the LeafGround window-handling page.
    await page.goto("https://leafground.com/window.xhtml");

    // Register the listener before clicking the button.
    const newPagePromise = context.waitForEvent("page");

    // Click the button to open a new browser window.
    await page.locator("//h5[text()='Click and Confirm new Window Opens']/following-sibling::button").click();

    // Wait for the new page event and capture the new Page object.
    const newPg = await newPagePromise;

    // Wait until the newly opened page is loaded.
    await newPg.waitForLoadState("load");

    // Locate the email textbox in the new window and enter the email.
    await newPg.getByRole("textbox", { name: "E-mail Address" }).fill("vineeth@gmail.com");

    // Verify the entered email in the new window.
    await expect(newPg.getByRole("textbox", { name: "E-mail Address" })).toHaveValue("vineeth@gmail.com");

    // Bring the original browser page to the foreground.
    await page.bringToFront();

    // Wait for observation during classroom demonstration.
    await page.waitForTimeout(5000);

});
