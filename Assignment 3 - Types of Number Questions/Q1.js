/*
# Assignment 3 - Types of Number Questions 

Question 1:

A system analyzes differences between consecutive digits in a number.

Write a program to:

1. Find the difference between every pair of adjacent digits.
2. Display all differences.
3. Count how many differences are even.
4. Find the largest difference.
5. If all differences are same, print Uniform Difference.
   Otherwise, print Non-Uniform Pattern.

Input:
84261

Output:
Differences: 4 2 4 5
Even Differences Count = 3
Max Difference = 5
Non-Uniform Pattern
*/

let num = 84261;

let str = num.toString();

let differences = "";
let evenCount = 0;
let max = 0;
let uniform = true;

for (let i = 0; i < str.length - 1; i++) {

    let diff = Math.abs(Number(str[i]) - Number(str[i + 1]));

    differences = differences + diff + " ";

    if (diff % 2 == 0) {
        evenCount++;
    }

    if (diff > max) {
        max = diff;
    }

    if (i > 0) {
        if (diff != Number(differences.split(" ")[0])) {
            uniform = false;
        }
    }
}

console.log("Differences: " + differences.trim());
console.log("Even Differences Count = " + evenCount);
console.log("Max Difference = " + max);

if (uniform == true) {
    console.log("Uniform Difference");
} else {
    console.log("Non-Uniform Pattern");
}