/*
# Assignment 5 - String Pattern Analysis Using Loops and Conditions 

Question 6: AI Chat Toxic Pattern Detector

An AI moderation system wants to detect whether a sentence contains three consecutive repeating characters.

If found, print:
Spam Pattern Found

Else, print:
Clean Message

Input:
heyyy broooo welcome

Output:
Spam Pattern Found
*/

let str = "heyyy broooo welcome";

let found = false;

for (let i = 0; i < str.length - 2; i++) {

    if (
        str[i] === str[i + 1] &&
        str[i] === str[i + 2]
    ) {

        found = true;
        break;
    }
}

if (found === true) {
    console.log("Spam Pattern Found");
} else {
    console.log("Clean Message");
}
