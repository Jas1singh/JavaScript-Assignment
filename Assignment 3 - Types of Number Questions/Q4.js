/*
# Assignment 3 - Types of Number Questions 

Question 4:

A system analyzes the gap between consecutive digits.

Write a program to:

1. Traverse digits from left to right.
2. Find the absolute difference between current digit and next digit.
3. Display each difference.
4. Count how many differences are greater than 2.
5. Find the maximum difference.
6. If all differences are less than or equal to 2,
   print Smooth Number.
   Otherwise, print Irregular Pattern.

Input:
86421

Output:
Differences: 2 2 2 1
Count (>2) = 0
Max Difference = 2
Smooth Number
*/

let num = 86421;

let str = num.toString();

let differences = "";
let count = 0;
let max = 0;

for (let i = 0; i < str.length - 1; i++) {

    let diff = Math.abs(Number(str[i]) - Number(str[i + 1]));

    differences = differences + diff + " ";

    if (diff > 2) {
        count++;
    }

    if (diff > max) {
        max = diff;
    }
}

console.log("Differences: " + differences.trim());
console.log("Count (>2) = " + count);
console.log("Max Difference = " + max);

if (count == 0) {
    console.log("Smooth Number");
} else {
    console.log("Irregular Pattern");
}