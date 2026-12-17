/*
# Assignment 3 - Types of Number Questions 

Question 3:

A system analyzes the relationship between a digit
and its immediate neighbors.

Write a program to:

1. Traverse digits from left to right, ignoring first and last digit.
2. For each digit, calculate the sum of its adjacent digits.
3. Check if current digit is equal to the sum of its neighbors.
4. Display matching digits.
5. Count how many matching digits exist.
6. If none found, print No Matching Digit.
   Otherwise, print Neighbor Sum Pattern Found.

Input:
121314

Output:
Matching Digits: 2 3
Count = 2
Neighbor Sum Pattern Found
*/

let num = 121314;

let str = num.toString();

let matching = "";
let count = 0;

for (let i = 1; i < str.length - 1; i++) {

    let current = Number(str[i]);

    let left = Number(str[i - 1]);

    let right = Number(str[i + 1]);

    let sum = left + right;

    if (current == sum) {
        matching = matching + current + " ";
        count++;
    }
}

if (count > 0) {
    console.log("Matching Digits: " + matching.trim());
    console.log("Count = " + count);
    console.log("Neighbor Sum Pattern Found");
} else {
    console.log("No Matching Digit");
}