/*
# Assignment 6 - Array Analysis Using Loops and Conditions 

Question 2:
Smart City Traffic Peak Load Analyzer

Problem Statement:

A smart city monitors traffic density at different time intervals in a day.

An element is called a peak traffic point if it is greater than or equal to its adjacent elements.

You are given an array traffic[] of size N.

Tasks:

1. Find all peak elements.
2. Calculate the sum of all peak traffic values.
3. Find the product of all peak traffic values.
4. Return the maximum peak value.

Note:
If only one element exists, it is the only peak.

Test Case 1

Input:
traffic = [10, 50, 30, 70, 60, 90, 80]

Output:
Peaks = [50, 70, 90]
Sum = 210
Product = 315000
Max Peak = 90

Test Case 2

Input:
traffic = [100, 200, 150, 180, 170]

Output:
Peaks = [200, 180]
Sum = 380
Product = 36000
Max Peak = 200

Test Case 3

Input:
traffic = [5]

Output:
Peaks = [5]
Sum = 5
Product = 5
Max Peak = 5
*/

let traffic = [10, 50, 30, 70, 60, 90, 80];

let peaks = [];
let sum = 0;
let product = 1;
let max = -Infinity;

for (let i = 0; i < traffic.length; i++) {

    let left = (i === 0 || traffic[i] >= traffic[i - 1]);

    let right = (i === traffic.length - 1 || traffic[i] >= traffic[i + 1]);

    if (left && right) {

        peaks.push(traffic[i]);

        sum = sum + traffic[i];

        product = product * traffic[i];

        if (traffic[i] > max) {
            max = traffic[i];
        }
    }
}

console.log("Peaks = [" + peaks.join(", ") + "]");
console.log("Sum = " + sum);
console.log("Product = " + product);
console.log("Max Peak = " + max);