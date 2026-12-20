// Import the test function from Playwright Test.
import test from "@playwright/test";

// Import the path module from Node.js.
import path from "path";

// Create a test to verify file upload using an input tag.
test("Test to verify file upload with input tag", async ({ page }) => {

    // Navigate to the DemoQA Upload and Download page.
    await page.goto("https://demoqa.com/upload-download");

    // Locate the file input and upload the specified file.
    await page.getByRole("button", { name: "Choose File" }).setInputFiles(
        path.join(__dirname, "../../Data/Testleaflogo.png")
    );

    // Wait for five seconds.
    await page.waitForTimeout(5000);

});