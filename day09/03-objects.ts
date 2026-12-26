//Non premitive datatype object stores a collections of data in a variable



// Map is an inbuilt object that stores data in key value pair

let inputVal = "madam"
let rev = "" // for reversal we create an empty string to hold the reversed value to check palindrome 

let learnerInfo = new Map<string,number>() // we are creating an empty object so that we can add values to the empty object to hold a record

console.log(learnerInfo);

/*Output :  Map(0) {} */

//If we need to add value to the empty object the method used is set()

learnerInfo.set("Ravi",786868768)
learnerInfo.set("Hari",456456)
learnerInfo.set("Sam",756756)
learnerInfo.set("Ram",65756756)

console.log(learnerInfo);

/* Output :
Map(4) {
  'Ravi' => 786868768,
  'Hari' => 456456,
  'Sam' => 756756,
  'Ram' => 65756756
} */


//get()

  console.log(learnerInfo.get("Ravi"));  //786868768
  
//has()

console.log(learnerInfo.has("Ravi")); // true

//delete()
console.log(learnerInfo.delete("Ravi")); 

//size
console.log(learnerInfo.size);


//clear()
learnerInfo.clear()
console.log(learnerInfo);



/* *****************Object in JS************************ */


const empDetails ={

    eName : "Ravi",
    cName : "Testleaf",
    eNum : 1234

}

console.log(empDetails.cName) //Here we are using a dot notation to retrive values from the collection

/* *****************Object in TS************************ */


const empDetails2 :{

    eName : string,
    cName : string,
    eNum : number,
    eStatus : boolean

} ={

    eName : "Ravi",
    cName : "Testleaf",
    eNum : 1234,
    eStatus : true

}

console.log(empDetails2.cName);
