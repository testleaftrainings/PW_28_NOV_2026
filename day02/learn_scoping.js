// Define a function to learn the difference between var, let, and const.
function learnVarLetConst() {

    // Declare a var variable and assign the value 100.
    var num = 100;

    // Create a block using the if statement.
    if (true) {

        // Redeclare the same var variable inside the block and assign 10.
        var num = 10;

        // Print the current value of num.
        console.log(num);
    }

    // Print the current value of num outside the block.
    console.log(num);
}

// Call the learnVarLetConst function.
learnVarLetConst();