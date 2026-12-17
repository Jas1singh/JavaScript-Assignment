/*
# Assignment 4 - Number Pattern Analysis Using Loops and Conditions 

 Question 5: 
A coding system calculates alternating sum of digits (add, subtract, add...).

Write a program to:

1. Traverse digits from left to right.
2. Add first digit, subtract second, add third, and so on.
3. Display final alternating sum.
4. If result is positive, print Positive Pattern.
   Else, print Negative Pattern.

Input:
1234

Output:
Result = -2
Negative Pattern

Input:
8642

Output:
Result = 8
Positive Pattern
*/

let num = 1234;
let str = num.toString();

let result = 0;
let sign = 1;

for (let i = 0; i < str.length; i++) {

    let digit = Number(str[i]);

    result = result + (digit * sign);

    sign = sign * -1;
}

console.log("Result = " + result);

if (result > 0) {
    console.log("Positive Pattern");
} else {
    console.log("Negative Pattern");
}