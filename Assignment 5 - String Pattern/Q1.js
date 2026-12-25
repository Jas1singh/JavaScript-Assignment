/*
# Assignment 5 - String Pattern Analysis Using Loops and Conditions 

Question 1: Smart Log File Error Pattern Detector

A cybersecurity company stores server logs containing repeated system activity characters.

To detect suspicious looping behavior, the analytics team wants a JavaScript program that finds the longest repeating substring present in the log file.

If multiple substrings have the same length, print the first one found.

Input:
abcabcbb

Output:
abc
*/

let str = "abcabcbb";

let longest = "";

for (let i = 0; i < str.length; i++) {

    for (let j = i + 1; j < str.length; j++) {

        let sub = str.substring(i, j);

        if (str.indexOf(sub, j) !== -1) {

            if (sub.length > longest.length) {
                longest = sub;
            }
        }
    }
}

console.log(longest);
