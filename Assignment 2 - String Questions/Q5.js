/*
# Assignment 2 - String Questions 

Question 5:

Count the number of unique characters present in a string.

Input:
aabbccdde

Output:
5

*/

let string = "aabbccdde";

let unique = "";

for (let i = 0; i < string.length; i++) {
    let found = false;

    for (let j = 0; j < unique.length; j++) {
        if (string[i] == unique[j]) {
            found = true;
            break;
        }
    }

    if (found == false) {
        unique = unique + string[i];
    }
}

console.log(unique.length);