import { LoginPage4 } from "../pages/loginPage"
import { test } from "@playwright/test";
import { WelcomePage } from "../pages/welcomePage";


test("Login Functionality in POM format", async ({ page }) => {

    const obj4 = new LoginPage4(page) // obj is the variable that holds the object which is nothing but the instance of the class

    await obj4.loadUrl("https://leaftaps.com/opentaps/control/main") // Here object is the instance of the class 
    await obj4.fillCredentials("democr", "crmsfa")
    await obj4.clickLogin()
  

    const wp = new WelcomePage(page) 
    wp.clickCRM()
})

