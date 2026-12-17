/*
# Assignment 2 - String Questions 

Question 2:

Reverse the entire sentence and reverse every individual word.
You must use the split() method.
Store the final result back into the original string variable.

Input:
Python is powerful

Output:
lufrewop si nohtyP
*/

let string = "Python is powerful";

let words = string.split(" ");

words.reverse();

let result = [];

for (let i = 0; i < words.length; i++) {
    let reverseWord = "";

    for (let j = words[i].length - 1; j >= 0; j--) {
        reverseWord = reverseWord + words[i][j];
    }

    result.push(reverseWord);
}

string = result.join(" ");

console.log(string);