/*
# Assignment 5 - String Pattern Analysis Using Loops and Conditions 

Question 5: Social Media Hashtag Trend Window

A social media company wants to analyze the smallest substring containing all unique characters from a hashtag.

Input:
aabcbcdbca

Output:
dbca

Explanation:
dbca contains all unique characters: a,b,c,d
*/

let str = "aabcbcdbca";

let unique = new Set(str).size;

let minLength = Infinity;
let result = "";

for (let i = 0; i < str.length; i++) {

    let set = new Set();

    for (let j = i; j < str.length; j++) {

        set.add(str[j]);

        if (set.size === unique) {

            if (j - i + 1 < minLength) {

                minLength = j - i + 1;
                result = str.substring(i, j + 1);
            }

            break;
        }
    }
}

console.log(result);
