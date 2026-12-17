/*
# Assignment 2 - String Questions 

Question 6:

Count how many times a particular word appears in a sentence.

Input Sentence:
iphone is good and iphone battery is strong

Word:
iphone

Output:
2

*/

let string = "iphone is good and iphone battery is strong";

let word = "iphone";

let words = string.split(" ");

let count = 0;

for (let i = 0; i < words.length; i++) {
    if (words[i] == word) {
        count++;
    }
}

console.log(count);