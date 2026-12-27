class LoginPage3 {

    url: string   // gobal declaration of a property
    usr: string
    pwd: string

    // url: string = "https://leaftaps.com/opentaps/control/main" // gobal declaration of a property
    // usr : string = "demosalesmanager"
    // pwd: string = "crmsfa"

    /* ***************NORMAL CONSTRUCTOR************************** */

    // constructor() { // constructor is a special method that gets invoked immediately when we create an object for a class
    //     console.log("I am a constructor");
    //     //Here since assiging the value of url, usr and pwd is my first priority I am moving this class inside the constructor block
    //     this.url = "https://leaftaps.com/opentaps/control/main" // property 
    //     this.usr = "demosalesmanager"
    //     this.pwd = "crmsfa"
    // }

    /* ***************PARAMETRIZED CONSTRUCTOR************************** */

    constructor(lfurl: string, lfusr: string, lfpwd: string) { // constructor is a special method that gets invoked immediately when we create an object for a class

        console.log("I am a constructor");
        //Here since assiging the value of url, usr and pwd is my first priority I am moving this class inside the constructor block
        this.url = lfurl // property 
        this.usr = lfusr
        this.pwd = lfpwd
    }



    loadUrl() { // method action to load the url

        console.log(`Load the url ${this.url}`);     // Here this keyword is the instance of the class similar to that of an object

    }

    fillCredentials() { // action to load the url

        console.log(`Fill the username ${this.usr} and password ${this.pwd}`);

    }

    clickLogin() { // action to load the url

        console.log(`Click login button `);

    }

}

const obj3 = new LoginPage3("https://leaftaps.com/opentaps/control/main", "demosalesmanager", "crmsfa") // obj is the variable that holds the object which is nothing but the instance of the class

obj3.loadUrl() // Here object is the instance of the class
obj3.fillCredentials()
obj3.clickLogin() 
