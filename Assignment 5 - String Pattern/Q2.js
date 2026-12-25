/*
# Assignment 5 - String Pattern Analysis Using Loops and Conditions 

Question 2: AI Auto-Correct Consecutive Word Remover

An AI-powered typing assistant often captures duplicate consecutive words while converting speech into text.

The company wants a JavaScript program that removes only consecutive duplicate words while preserving the original sentence structure.

Input:
hello hello hello team meeting meeting started

Output:
hello team meeting started
*/

let str = "hello hello hello team meeting meeting started";

let words = str.split(" ");
let result = [];

for (let i = 0; i < words.length; i++) {

    if (i === 0 || words[i] !== words[i - 1]) {
        result.push(words[i]);
    }
}

console.log(result.join(" "));
