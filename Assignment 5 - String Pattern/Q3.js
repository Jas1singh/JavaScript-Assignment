/*
# Assignment 5 - String Pattern Analysis Using Loops and Conditions 

Question 3: Secure Banking Transaction Analyzer

A banking server generates encrypted transaction IDs using letters and digits.

The fraud detection team wants a JavaScript program to find the first digit that does not repeat in the transaction ID.

If no unique digit exists, print:

No unique digit found

Input:
A122334455667789

Output:
8
*/

let str = "A122334455667789";

let found = false;

for (let i = 0; i < str.length; i++) {

    if (str[i] >= '0' && str[i] <= '9') {

        let count = 0;

        for (let j = 0; j < str.length; j++) {

            if (str[i] === str[j]) {
                count++;
            }
        }

        if (count === 1) {
            console.log(str[i]);
            found = true;
            break;
        }
    }
}

if (found === false) {
    console.log("No unique digit found");
}
