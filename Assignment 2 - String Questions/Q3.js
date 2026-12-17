/*
# Assignment 2 - String Questions 

Question 3:

Find the first character that appears only once in a string.
The program should work for uppercase and lowercase letters.

Input:
aabbccddefg

Output:
e

*/

let string = "aabbccddefg";

let found = false;

for (let i = 0; i < string.length; i++) {
    let count = 0;

    for (let j = 0; j < string.length; j++) {
        if (string[i] == string[j]) {
            count++;
        }
    }

    if (count == 1) {
        console.log(string[i]);
        found = true;
        break;
    }
}

if (found == false) {
    console.log("No non-repeated character found");
}