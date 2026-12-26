
//numeric enum 

// enum report {

//     "pass",
//     "fail"=7,
//     "skip"
// }

// console.log(report.pass);
// console.log(report.fail);
// console.log(report.skip);

//heterogenous enum 

enum report {

    "pass",
    "fail"="FAILED",
    "skip"="SKIPPED"
} 

console.log(report.pass);
console.log(report.fail);
console.log(report.skip);

enum BrowserType {

    Chrome="CHROME",
    Firefox ="FIREFOX"

}

function launchBrowser(browser:BrowserType){

console.log(`The launch of browser ${browser}`);


}

launchBrowser(BrowserType.Chrome)