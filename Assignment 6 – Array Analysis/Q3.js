/*
# Assignment 6 - Array Analysis Using Loops and Conditions 

Question 3:
Industrial Sensor Peak Energy Monitoring System

Problem Statement:

A factory machine records energy consumption at regular intervals.

A peak is defined as a value greater than or equal to its neighbors.

Tasks:

1. Find all peak energy values.
2. Compute sum of squares of peak values.
3. Compute average of peak values.
4. Return difference between max peak and min peak.
5. If no peaks, return -1.

Test Case 1

Input:
energy = [20, 40, 30, 60, 50]

Output:
Peaks = [40, 60]
Sum of squares = 5200
Average = 50
Difference = 20

Test Case 2

Input:
energy = [10, 20, 15, 25, 20, 30]

Output:
Peaks = [20, 25, 30]
Sum of squares = 1525
Average = 25
Difference = 10

Test Case 3

Input:
energy = [5]

Output:
Peaks = [5]
Sum of squares = 25
Average = 5
Difference = 0
*/

let energy = [20, 40, 30, 60, 50];

let peaks = [];
let sum = 0;
let min = Infinity;
let max = -Infinity;

for (let i = 0; i < energy.length; i++) {

    let left = (i === 0 || energy[i] >= energy[i - 1]);

    let right = (i === energy.length - 1 || energy[i] >= energy[i + 1]);

    if (left && right) {

        peaks.push(energy[i]);

        sum = sum + energy[i] * energy[i];

        if (energy[i] < min) {
            min = energy[i];
        }

        if (energy[i] > max) {
            max = energy[i];
        }
    }
}

console.log("Peaks = [" + peaks.join(", ") + "]");

if (peaks.length === 0) {

    console.log("-1");

} else {

    console.log("Sum of squares = " + sum);

    console.log("Average = " + peaks.reduce((a, b) => a + b, 0) / peaks.length);

    console.log("Difference = " + (max - min));
}