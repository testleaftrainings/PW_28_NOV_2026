

import {test } from "@playwright/test";

test("Handling unknown datatype",async ({page}) => {
    
await page.goto("http://leaftaps.com/opentaps/control/main")


//username received from external source

let username : any = 123 //"democsr2"

if (typeof username === "string") {

    await page.locator("#username").fill(username)
}
else{
    console.log("Invalide username datatype");
    
}


})