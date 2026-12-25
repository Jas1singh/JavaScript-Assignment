/*
# Assignment 5 - String Pattern Analysis Using Loops and Conditions 

Question 4: Cloud Storage Duplicate File Name Resolver

A cloud storage company stores uploaded filenames from users.

Sometimes multiple duplicate filenames are uploaded.

The system should:

1. Keep the first occurrence unchanged.
2. Add (1), (2), (3)... for duplicates.

Input:
file file image file image data

Output:
file file(1) image file(2) image(1) data
*/

let str = "file file image file image data";

let words = str.split(" ");

let count = {};
let result = [];

for (let i = 0; i < words.length; i++) {

    let word = words[i];

    if (count[word] === undefined) {

        count[word] = 0;
        result.push(word);

    } else {

        count[word]++;

        result.push(word + "(" + count[word] + ")");
    }
}

console.log(result.join(" "));
