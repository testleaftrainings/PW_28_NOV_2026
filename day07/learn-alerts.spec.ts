
import { test, expect } from "@playwright/test";

// Create a test to handle JavaScript alerts.
test("Test to handle alert", async ({ page }) => {

    // Navigate to the LeafGround alert-handling page.
    await page.goto("https://leafground.com/alert.xhtml");

    // Register an event listener to handle JavaScript dialogs.
    page.on("dialog", async (dialogAlert) => {

        // Check whether the dialog is a simple alert.
        if (dialogAlert.type() === "alert") {

            // Print the alert message.
            console.log(dialogAlert.message());

            // Accept the simple alert.
            await dialogAlert.accept();

        }

        // Check whether the dialog is a confirmation alert.
        else if (dialogAlert.type() === "confirm") {

            // Print the confirmation message.
            console.log(dialogAlert.message());

            // Accept the confirmation alert.
            await dialogAlert.accept();

        }

        // Check whether the dialog is a prompt alert.
        else if (dialogAlert.type() === "prompt") {

            // Print the prompt message.
            console.log(dialogAlert.message());

            // Accept the prompt alert and enter the input text.
            await dialogAlert.accept("Prompt alert handled");

        }

    });

    // Click the button to trigger the simple alert.
    await page.locator("//h5[text()=' Alert (Simple Dialog)']/following-sibling::button").click();

    // Click the button to trigger the confirmation alert.
    await page.locator("//h5[text()=' Alert (Confirm Dialog)']/following-sibling::button").click();

    // Click the button to trigger the prompt alert.
    await page.locator("//h5[text()=' Alert (Prompt Dialog)']/following-sibling::button").click();

    // Wait for observation during classroom demonstration.
    await page.waitForTimeout(3000);

});
