/*
# Assignment 6 - Array Analysis Using Loops and Conditions 

Question 4:
Sum of Leaders in an Array After Filtering Invalid Data

Problem Statement:

A company collects daily performance scores of employees. However, the dataset may contain invalid entries.

An element is called a leader if:

1. It is greater than all elements to its right side.
2. The element must be valid, i.e., it should not be:
   - Negative number
   - Zero
3. Rightmost valid element is always considered a leader.

Input Format:

First line → integer n
Second line → n space-separated integers

Output Format:

Single integer → sum of all valid leader elements.
If no valid elements exist → return -1.

Rules:

Before finding leaders:

1. Ignore all negative values and zeros.
2. Work only on positive numbers.
3. Then find leaders from the filtered sequence.

Test Case 1

Input:
8
16 0 17 4 -3 3 5 2

Processing:
Filtered array:
[16, 17, 4, 3, 5, 2]

Leaders:
[17, 5, 2]

Output:
24

Test Case 2

Input:
6
-1 0 -5 0 -2 -3

Output:
-1

Test Case 3

Input:
5
10 20 30 40 50

Processing:
Filtered array:
[10, 20, 30, 40, 50]

Leaders:
[50]

Output:
50
*/

let arr = [16, 0, 17, 4, -3, 3, 5, 2];

let filtered = [];

for (let i = 0; i < arr.length; i++) {

    if (arr[i] > 0) {
        filtered.push(arr[i]);
    }
}

let leaders = [];
let sum = 0;

for (let i = 0; i < filtered.length; i++) {

    let isLeader = true;

    for (let j = i + 1; j < filtered.length; j++) {

        if (filtered[i] <= filtered[j]) {
            isLeader = false;
            break;
        }
    }

    if (isLeader) {
        leaders.push(filtered[i]);
        sum = sum + filtered[i];
    }
}

if (leaders.length === 0) {
    console.log(-1);
} else {
    console.log(sum);
}