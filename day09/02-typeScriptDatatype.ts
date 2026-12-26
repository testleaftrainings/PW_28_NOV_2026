
/* Datatypes in TS

1. number
2. boolean
3. string
4. undefined
5. null
----------------------

6. any
7. unknown
8. tuple

*/

// console.log("This is a typescript file")

//any datatype loosely typed
// If we need the behaviour of JavaScript in TypeScript which is dynammic typing then we will go for "any" datatype

let eName : any = "Ravi" // Implicit inference eName taken as string datatype whereas we are explicitrly telling typescript to take it as any datatype so that we can handle any datatype for a particulat scenario
eName = true // 



/* **************unknown datatype in TS******************** */

let val : any = 123// the value comes from outside 

//The scenario is we can neither be too strict nor be too dynamically typed/loosely ("any")

//Then unknown datatype came where it is ready to accept any datatype type but will implement only as per our requirement using an if condition,

let data : unknown = "Hello"

if (typeof data==="string") { // A safety net used in typescript so that the value that comes from outside is handled in the right way

   console.log(data.toUpperCase()) 
 }
else{
    console.log("It is not an expected datatype");
    
}
// console.log(data.toUpperCase())



//tuple is an array in TS

let arrayVal:[string,number,boolean] =["Hello",123,true]


