//Class : Is a blue print 

//Example one with "NORMAL METHOD"

class LoginPage1{

   url : string = "https://leaftaps.com/opentaps/control/main" // property
   usr : string ="demosalesmanager"
   pwd : string = "crmsfa"

   loadUrl(){ // method action to load the url

    console.log(`Load the url ${this.url}`);     // Here this keyword is the instance of the class similar to that of an object

}

fillCredentials(){ // action to load the url

    console.log(`Fill the username ${this.usr} and password ${this.pwd}`);    

}

clickLogin(){ // action to load the url

    console.log(`Click login button `);    

}


}

// new LoginPage().loadUrl() // Here object is the instance of the class 
// new LoginPage().fillCredentials() 
// new LoginPage().clickLogin() 

const obj1 = new LoginPage1() // obj is the variable that holds the object which is nothing but the instance of the class

obj1.loadUrl() // Here object is the instance of the class 
obj1.fillCredentials() 
obj1.clickLogin() 



/* **********************************PARAMETERIZED METHOD****************************************************** */


//Example one with "PARAMETERIZED METHOD"

// class LoginPage2{

// loadUrl(url:string){ // method action to load the url

//     console.log(`Load the url ${url}`);    

// }

// fillCredentials(usr:string,pwd:string){ // action to load the url

//     console.log(`Fill the username ${usr} and password ${pwd}`);    

// }

// clickLogin(){ // action to load the url

//     console.log(`Click login button `);    

// }


// }

// // new LoginPage2).loadUrl() // Here object is the instance of the class 
// // new LoginPage2().fillCredentials() 
// // new LoginPage2().clickLogin() 

// const obj2 = new LoginPage2() // obj is the variable that holds the object which is nothing but the instance of the class

// obj2.loadUrl("https://leaftaps.com/opentaps/control/main") // Here object is the instance of the class 
// obj2.fillCredentials("democr","crmsfa") 
// obj2.clickLogin() 

// loadUrl()
// fillCredentials()
// clickLogin()


/* Object Literal :
*/

// const loginPage ={

//     Url1 : "www.qa.leaftaps.com",
//     Url2 : "www.prod.leaftaps.com",
//     Url3 : "www.dev.leaftaps.com",

// }
// console.log(loginPage.Url1)

/* Steps to test login page  to 

1. Launching of the browser.
2. Loading the url.
3. Fill the credentials
4. Click the login button*/

//Step1

// function loadUrl(){ // action to load the url

//     console.log(`Load the url`);    

// }
// loadUrl()

// //Step2

// function fillCredentials(){ // action to load the url

//     console.log(`Fill the username and password`);    

// }
// fillCredentials()


// //Step3

// function clickLogin(){ // action to load the url

//     console.log(`Click login button `);    

// }
// clickLogin()