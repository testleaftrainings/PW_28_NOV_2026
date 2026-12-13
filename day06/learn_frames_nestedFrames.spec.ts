
import { test, expect } from "@playwright/test";

// Create a test to learn nested frames
test("Test to learn nested frames", async ({ page }) => {

    // Load the LeafGround frames page
    await page.goto("https://leafground.com/frame.xhtml");

    // Locate the outer frame using its src attribute
    const outerFrame = page.frameLocator("[src='page.xhtml']");

    // Locate the inner frame inside the outer frame
    const innerFrame = outerFrame.frameLocator("[src='framebutton.xhtml']");

    // Locate and click the button inside the inner frame
    await innerFrame.getByRole("button", { name: "Click Me" }).click();

    // Verify the button text after clicking
    await expect(
        innerFrame.getByRole("button", { name: "Hurray! You Clicked Me" })
    ).toBeVisible();

});
