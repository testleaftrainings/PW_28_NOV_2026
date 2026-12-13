
import { test, expect } from "@playwright/test";

// Create a test to learn frame handling
test("Test to learn frames", async ({ page }) => {

    // Load the LeafGround frames page
    await page.goto("https://leafground.com/frame.xhtml");

    // Locate the iframe using its src attribute
    const frameReference = page.frameLocator("[src='default.xhtml']");

    // Locate and click the button inside the iframe
    await frameReference.getByRole("button", { name: "Click Me" }).click();

    // Verify the button response after clicking
    await expect(
        frameReference.getByRole("button", { name: "Hurray! You Clicked Me" })
    ).toBeVisible();

});
