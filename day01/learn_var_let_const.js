// var, let, const


// ================================
// var
// ================================

// Declare a variable using var.
var mark;

// Assign the value 100 to the variable.
mark = 100;

// Redeclaration is possible with var.
// var mark = 150;

// Reassignment is possible with var.
mark = 200;

// Print the current value of mark.
console.log(mark);


// var is function-scoped.
// A var variable declared inside a block can be accessed outside that block.


// ================================
// let
// ================================

// Declare a variable using let and assign the value 50.
let score = 50;

// Redeclaration of the same let variable in the same scope is not allowed.
// let score = 100;

// Reassignment of a let variable is allowed.
score = 100;

// Print the current value of score.
console.log(score);


// ================================
// const
// ================================

// Declare a constant using const.
const password = 12345;

// Reassignment of a const variable is not allowed.
// password = 54321;

// Redeclaration of a const variable is not allowed.
// const password = 54321;

// Print the value of password.
console.log(password);
