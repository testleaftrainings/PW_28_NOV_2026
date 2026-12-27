import { Page } from "@playwright/test";

export class LoginPage4 {

    lfpage:Page // we are declaring lfpage as a global property so that we can use ot across all the methods 

    constructor(pg:Page) { // here pg is the parameter that holds the page fixrure which is passed as an argument of the constructor
        this.lfpage = pg
    }

    async loadUrl(url: string) { // method action to load the url

        await this.lfpage.goto(url) // here we are getting this error beciase : Cannot find name 'page'
        console.log(`Load the url ${url}`);

    }

    async fillCredentials(usr: string, pwd: string) { // action to load the url

        await this.lfpage.locator("#username").fill(usr)
        await this.lfpage.locator("#password").fill(pwd)
        console.log(`Fill the username ${usr} and password ${pwd}`);

    }

    async clickLogin() { // action to load the url

        await this.lfpage.locator(".decorativeSubmit").click()
        console.log(`Click login button `);

    }


}


// const obj4 = new LoginPage4() // obj is the variable that holds the object which is nothing but the instance of the class

// obj4.loadUrl("https://leaftaps.com/opentaps/control/main") // Here object is the instance of the class
// obj4.fillCredentials("democr", "crmsfa")
// obj4.clickLogin() 