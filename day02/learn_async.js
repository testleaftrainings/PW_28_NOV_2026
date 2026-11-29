// JavaScript supports asynchronous programming.

// Execute the first statement immediately.
console.log("Enter username");

// Schedule the password statement to execute after 5 seconds.
setTimeout(() => {

    // Print the password message after the delay.
    console.log("Enter password");

}, 5000);

// Execute the click statement immediately without waiting for the setTimeout.
console.log("Click");