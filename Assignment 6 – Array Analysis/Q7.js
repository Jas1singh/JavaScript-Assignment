/*
# Assignment 6 - Array Analysis Using Loops and Conditions 

Question 7:
Factory Production – Factorial Expansion List

Problem Statement:

A factory produces items where production capacity is defined using factorial growth.

Given a list of numbers, replace each number with its factorial value.

Then perform analysis on the resulting list.

Tasks:

1. Convert each element to factorial.
2. Find sum of all factorial values.
3. Find maximum factorial value.
4. Count how many factorial values are even.

Input:
A list of integers.

Example 1:

Input:
[3, 4, 5]

Processing:
3! = 6
4! = 24
5! = 120

Output:
[6, 24, 120]
Sum = 150
Max = 120
Even Count = 3
*/

let arr = [3, 4, 5];

let factorials = [];
let sum = 0;
let max = -Infinity;
let evenCount = 0;

for (let i = 0; i < arr.length; i++) {

    let fact = 1;

    for (let j = 1; j <= arr[i]; j++) {
        fact = fact * j;
    }

    factorials.push(fact);

    sum = sum + fact;

    if (fact > max) {
        max = fact;
    }

    if (fact % 2 === 0) {
        evenCount++;
    }
}

console.log("Factorials = [" + factorials.join(", ") + "]");
console.log("Sum = " + sum);
console.log("Max = " + max);
console.log("Even Count = " + evenCount);