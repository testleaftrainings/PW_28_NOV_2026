import { LoginPage4 } from "./loginPage";


export class WelcomePage extends LoginPage4{

   async clickCRM() { // method action to load the url

        await this.lfpage.locator('//a[contains(text(),"CRM" )]').click()

    }
}