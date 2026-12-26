

import { test } from "@playwright/test";

test("Handling unknown datatype", async ({ page }) => {

    await page.goto("http://leaftaps.com/opentaps/control/main")


    //username received from external source

    await page.locator("#username").fill(process.env.username as string)

    // await page.locator("#username").fill(<username>string)




})

