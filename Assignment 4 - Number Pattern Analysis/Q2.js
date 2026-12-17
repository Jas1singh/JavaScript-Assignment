/*
# Assignment 4 - Number Pattern Analysis Using Loops and Conditions 

 Question 2: 
A number validation system checks whether digits of an ID follow a strict increasing pattern. The moment the pattern breaks, the system stops further checking.

Write a program to:

1. Traverse the digits from left to right.
2. Check whether each digit is greater than the previous digit.
3. If the pattern breaks at any point, stop checking further using break.
4. Display the position where the order breaks (1-based index).
5. If no break occurs, print Strictly Increasing Number.

Input:
12357

Output:
Strictly Increasing Number

Input:
12342

Output:
Break at position = 4
Not Increasing Number
*/

let num = 12342;
let str = num.toString();

let found = false;

for (let i = 1; i < str.length; i++) {

    if (Number(str[i]) <= Number(str[i - 1])) {

        console.log("Break at position = " + (i + 1));
        console.log("Not Increasing Number");

        found = true;
        break;
    }
}

if (found == false) {
    console.log("Strictly Increasing Number");
}