/*
# Assignment 4 - Number Pattern Analysis Using Loops and Conditions 

 Question 4: 
A number analysis system checks whether the gap between digits follows a consistent pattern.

Write a program to:

1. Find the absolute difference between first two digits.
2. Compare this difference with all next adjacent digit differences.
3. If any difference is not equal to the first difference, stop using break.
4. Display:
   - Initial gap
   - Whether all gaps are same or not.

Input:
8642

Output:
Initial Gap = 2
Consistent Pattern

Input:
97531

Output:
Initial Gap = 2
Consistent Pattern

Input:
5321

Output:
Initial Gap = 2
Pattern Break Detected
*/

let num = 5321;
let str = num.toString();

let initialGap = Math.abs(Number(str[0]) - Number(str[1]));
let consistent = true;

for (let i = 1; i < str.length - 1; i++) {

    let gap = Math.abs(Number(str[i]) - Number(str[i + 1]));

    if (gap != initialGap) {
        consistent = false;
        break;
    }
}

console.log("Initial Gap = " + initialGap);

if (consistent == true) {
    console.log("Consistent Pattern");
} else {
    console.log("Pattern Break Detected");
}