// Import the test function from Playwright Test.
import test from "@playwright/test";

// Import the path module from Node.js.
import path from "path";

// Create a test to verify file upload without directly using an input tag.
test("Test to verify file upload without input tag", async ({ page }) => {

    // Navigate to the Blazorise File Picker documentation page.
    await page.goto("https://blazorise.com/docs/components/file-picker");

    // Listen for the filechooser event before clicking the Choose files element.
    const fileUploadPromise = page.waitForEvent("filechooser");

    // Click the first Choose files element to trigger the file chooser.
    await page.locator("//span[text()='Choose files']").first().click();

    // Wait for the filechooser event and retrieve the file chooser object.
    const fileUploadRef = await fileUploadPromise;

    // Select the file to upload using the file chooser object.
    await fileUploadRef.setFiles(
        path.join(__dirname, "../../Data/Testleaflogo.png")
    );

    // Wait for five seconds.
    await page.waitForTimeout(5000);

});