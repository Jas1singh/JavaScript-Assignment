/*
# Assignment 2 - String Questions 

Question 7:

Remove duplicate words from a string while maintaining
their original order.

Input:
hello hello how are are you

Output:
hello how are you
*/

let string = "hello hello how are are you";

let words = string.split(" ");

let result = [];

for (let i = 0; i < words.length; i++) {
    let found = false;

    for (let j = 0; j < result.length; j++) {
        if (words[i] == result[j]) {
            found = true;
            break;
        }
    }

    if (found == false) {
        result.push(words[i]);
    }
}

string = result.join(" ");

console.log(string);