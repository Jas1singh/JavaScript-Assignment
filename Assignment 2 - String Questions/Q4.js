/*
# Assignment 2 - String Questions 

Question 4:

Find the shortest word from a given sentence.

Input:
Python is very easy to learn

Output:
is

*/

let string = "Python is very easy to learn";

let words = string.split(" ");

let shortest = words[0];

for (let i = 1; i < words.length; i++) {
    if (words[i].length < shortest.length) {
        shortest = words[i];
    }
}

console.log(shortest);