/*
# Assignment 3 - Types of Number Questions 

Question 2:

A validation system checks symmetry in digit sums.

Write a program to:

1. Split the number into two halves.
2. Find the sum of first half digits.
3. Find the sum of second half digits.
4. Display both sums.
5. If both sums are equal, print Balanced Number.
   Otherwise, print Unbalanced Number.

Input:
123321

Output:
First Half Sum = 6
Second Half Sum = 6
Balanced Number
*/

let num = 123321;

let str = num.toString();

let mid = str.length / 2;

let firstSum = 0;
let secondSum = 0;

for (let i = 0; i < mid; i++) {
    firstSum = firstSum + Number(str[i]);
}

for (let i = mid; i < str.length; i++) {
    secondSum = secondSum + Number(str[i]);
}

console.log("First Half Sum = " + firstSum);
console.log("Second Half Sum = " + secondSum);

if (firstSum == secondSum) {
    console.log("Balanced Number");
} else {
    console.log("Unbalanced Number");
}