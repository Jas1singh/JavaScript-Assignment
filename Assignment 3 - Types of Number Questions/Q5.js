/*
# Assignment 3 - Types of Number Questions 

Question 5:

A number is called a Tech Number if:

1. It has an even number of digits.
2. Split it into two equal halves.
3. Add both halves.
4. Square the sum.
5. If the result equals the original number,
   it is a Tech Number.

Write a program to:

1. Count digits.
2. If digits are even, split the number.
3. Find sum of both halves.
4. Square the sum.
5. Display intermediate values.
6. Check and print result.

Input:
2025

Output:
First Half = 20
Second Half = 25
Sum = 45
Square = 2025
Tech Number
*/

let num = 2025;

let str = num.toString();

let digits = str.length;

if (digits % 2 == 0) {

    let mid = digits / 2;

    let firstHalf = Number(str.substring(0, mid));

    let secondHalf = Number(str.substring(mid));

    let sum = firstHalf + secondHalf;

    let square = sum * sum;

    console.log("First Half = " + firstHalf);
    console.log("Second Half = " + secondHalf);
    console.log("Sum = " + sum);
    console.log("Square = " + square);

    if (square == num) {
        console.log("Tech Number");
    } else {
        console.log("Not a Tech Number");
    }

} else {
    console.log("Not a Tech Number");
}