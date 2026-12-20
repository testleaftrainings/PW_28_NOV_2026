// Import the test function from Playwright Test.
import test from "@playwright/test";

// Import the path module from Node.js.
import path from "path";

// Create a test to verify file download functionality.
test("Test to verify file download", async ({ page }) => {

    // Navigate to the DemoQA Upload and Download page.
    await page.goto("https://demoqa.com/upload-download");

    // Listen for the download event before clicking the Download button.
    const fileDownloadPromise = page.waitForEvent("download");

    // Click the Download button to trigger the file download.
    await page.getByRole("button", { name: "Download" }).click();

    // Wait for the download event and retrieve the downloaded file object.
    const fileDownloadRef = await fileDownloadPromise;

    // Save the downloaded file using its suggested filename.
    await fileDownloadRef.saveAs(
        path.join(__dirname, `../../Download/${fileDownloadRef.suggestedFilename()}`)
    );

    // Wait for three seconds.
    await page.waitForTimeout(3000);

});