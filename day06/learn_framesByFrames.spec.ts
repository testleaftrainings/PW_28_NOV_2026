
import { test, expect } from "@playwright/test";

// Create a test to learn frame handling using page.frames()
test("Test to learn frames", async ({ page }) => {

    // Load the LeafGround frames page
    await page.goto("https://leafground.com/frame.xhtml");

    // Retrieve all frames available on the page
    const allFrames = page.frames();

    // Print the total number of frames
    console.log("Total Frames:", allFrames.length);

    // Display the frame URLs for identification
    for (let i = 0; i < allFrames.length; i++) {
        console.log(i, allFrames[i].url());
    }

    // Access the first iframe (index 1; index 0 is the main page)
    await allFrames[1].getByRole("button", { name: "Click Me" }).click();

    // Verify the button response
    await expect(
        allFrames[1].getByRole("button", { name: "Hurray! You Clicked Me" })
    ).toBeVisible();

});
