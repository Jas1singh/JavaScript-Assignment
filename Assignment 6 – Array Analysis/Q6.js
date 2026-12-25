/*
# Assignment 6 - Array Analysis Using Loops and Conditions 

Question 6:

A security system logs employee entry IDs during a day.

Only prime-numbered IDs are considered valid VIP entries.

Tasks:

1. Extract all prime IDs from the list.
2. Find the sum of prime IDs.
3. Find the maximum prime ID.
4. Count how many prime entries exist.

Input:
A list of integers (may contain duplicates and non-prime numbers).

Example 1:

Input:
[12, 5, 7, 9, 11, 14, 17]

Output:
Prime IDs = [5, 7, 11, 17]
Sum = 40
Max = 17
Count = 4

Example 2:

Input:
[4, 6, 8, 10]

Output:
Prime IDs = []
Sum = 0
Max = -1
Count = 0
*/

let arr = [12, 5, 7, 9, 11, 14, 17];

let primes = [];
let sum = 0;
let max = -1;

for (let i = 0; i < arr.length; i++) {

    let isPrime = true;

    if (arr[i] <= 1) {
        isPrime = false;
    }

    for (let j = 2; j <= Math.sqrt(arr[i]); j++) {

        if (arr[i] % j === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {

        primes.push(arr[i]);

        sum = sum + arr[i];

        if (arr[i] > max) {
            max = arr[i];
        }
    }
}

console.log("Prime IDs = [" + primes.join(", ") + "]");
console.log("Sum = " + sum);
console.log("Max = " + max);
console.log("Count = " + primes.length);