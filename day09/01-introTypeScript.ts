
//Implicit Inference:

let eNamets1 = "Arjun" // Initilization = declaration + assignment
eNamets1 = 1234 // Static typing // Implicit Inference


//Explicit Inference :

let eNamets2 : string = "Ravi" // Initilization = declaration + assignment
eNamets2 = 1234 // Static typing // Explicit Inference


/* Understaning:
1. In JS any kind of datatyie is assignable to a variable
2. In TS only the same kind of datatype can be reassigned */


// Define a function named addNumbers.
function addNumbers2() {

    // Declare the first number.
    let a = 100;

    // Declare the second number.
    let b = 200;

    // Add both numbers and store the result in c.
    let c = a + b;

    // Return the calculated result to the function caller.
    return c;
}

// Call the addNumbers function and print its returned value.
console.log(addNumbers2());