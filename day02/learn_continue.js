// Skip the current iteration alone.
function learnBreak() {

    // Start the loop from 1 and continue until 5.
    for (let i = 1; i <= 5; i++) {

        // Check whether the current value is 3.
        if (i === 3) {

            // Skip the current iteration when i is 3.
            continue;
        }

        // Print the current value of i.
        console.log(i);
    }
}

// Call the learnBreak function.
learnBreak();