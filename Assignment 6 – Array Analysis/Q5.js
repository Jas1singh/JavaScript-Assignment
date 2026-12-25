/*
# Assignment 6 - Array Analysis Using Loops and Conditions 

Question 5:

Given an unsorted array arr[] of size N having both negative and positive integers.

The task is to place all negative elements at the end of the array without changing the order of positive elements and negative elements.

Example 1:

Input:
N = 8
arr[] = {1, -1, 3, 2, -7, -5, 11, 6}

Output:
1 3 2 11 6 -1 -7 -5

Example 2:

Input:
N = 8
arr[] = {-5, 7, -3, -4, 9, 10, -1, 11}

Output:
7 9 10 11 -5 -3 -4 -1
*/

let arr = [1, -1, 3, 2, -7, -5, 11, 6];

let positive = [];
let negative = [];

for (let i = 0; i < arr.length; i++) {

    if (arr[i] >= 0) {
        positive.push(arr[i]);
    } else {
        negative.push(arr[i]);
    }
}

let result = positive.concat(negative);

console.log(result.join(" "));