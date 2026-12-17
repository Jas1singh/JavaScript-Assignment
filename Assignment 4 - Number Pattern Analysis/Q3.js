/*
# Assignment 4 - Number Pattern Analysis Using Loops and Conditions 

 Question 3: 
A financial system scans transaction IDs digit by digit. If a digit '0' is found, the system immediately stops processing further digits for security reasons.

Write a program to:

1. Traverse each digit of the number from right to left.
2. Display each digit processed before encountering 0.
3. Stop the loop immediately when 0 is found using break.
4. Count how many digits were processed before termination.
5. If no zero is found, print No Zero Found.

Input:
572049

Output:
Digits Processed: 9 4
Count = 2
Zero Found - Process Stopped

Input:
56789

Output:
Digits Processed: 9 8 7 6 5
Count = 5
No Zero Found
*/

let num = 572049;
let str = num.toString();

let digits = "";
let count = 0;
let found = false;

for (let i = str.length - 1; i >= 0; i--) {

    let digit = Number(str[i]);

    if (digit == 0) {
        found = true;
        break;
    }

    digits = digits + digit + " ";
    count++;
}

console.log("Digits Processed: " + digits.trim());
console.log("Count = " + count);

if (found == true) {
    console.log("Zero Found - Process Stopped");
} else {
    console.log("No Zero Found");
}