//TypeAias - 


// Union Type 

// let usernameTextbox : any = undefined //"hello@testleaf.com"
// usernameTextbox = 2312341

//keyword called type used to defined a datatype

type usernameTextbox = string | number | boolean

//Here usenameTextBox becomes another datatype that we created to handle only 2 types of datatypes from the user

let userNameEmailid : usernameTextbox = true //"hello@testleaf.com"


// We can also have type alias for different values 

 type supportedBrowser = "chrome" | "msedge"

function invokeBrowser(browserType:supportedBrowser) {

if (browserType === "msedge") {
    console.log("Launch the browser msedge");
    
}
else if(browserType === "chrome"){

console.log("Launch the browser chrome");

}else{

console.log("Restricted browser");

}    
}

invokeBrowser("msedge")

//Intersection TypeAlias :

type admin={
    adminName : string,
    priveleges : string
}


type user = { 
    userName : string,
    userMob : number,
    active : boolean
}

type qa = admin & user


const qaProfile : qa = {
adminName : "Testleaf",
priveleges : "admin",
userName : "Ravi",
userMob:768767,
active:true

}

console.log(qaProfile.userName);


