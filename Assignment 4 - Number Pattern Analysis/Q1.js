/*
# Assignment 4 - Number Pattern Analysis Using Loops and Conditions 

 Question 1: 
A data analytics company studies patterns in numeric transaction IDs to detect hidden behaviors.

Write a program to:

1. Find the product of every pair of adjacent digits.
2. Display all the products.
3. Find the sum of all these products.
4. Find the smallest product value.
5. If the sum of products is divisible by the total number of digits, print Stable Number.
   Otherwise, print Unstable Number.

Input:
57294

Output:
Products: 35 14 18 36
Sum = 103
Smallest = 14
Unstable Number
*/

let num = 57294;
let str = num.toString();

let products = "";
let sum = 0;
let smallest = Infinity;

for (let i = 0; i < str.length - 1; i++) {

    let product = Number(str[i]) * Number(str[i + 1]);

    products = products + product + " ";
    sum = sum + product;

    if (product < smallest) {
        smallest = product;
    }
}

console.log("Products: " + products.trim());
console.log("Sum = " + sum);
console.log("Smallest = " + smallest);

if (sum % str.length == 0) {
    console.log("Stable Number");
} else {
    console.log("Unstable Number");
}
