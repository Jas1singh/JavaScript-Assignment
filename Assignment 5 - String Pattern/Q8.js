/*
# Assignment 5 - String Pattern Analysis Using Loops and Conditions 

Question 8: Intelligent Search Query Compressor

A search engine company wants to compress user queries.

Rules:

1. Count frequency of each character.
2. Display characters in sorted order.
3. Ignore spaces.
4. Case insensitive.

Input:
Google Search

Output:
a1c1e2g2h1l1o2r1s1t1
*/

let str = "Google Search";

str = str.toLowerCase().replaceAll(" ", "");

let freq = {};

for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    if (freq[ch] === undefined) {
        freq[ch] = 1;
    }
    else {
        freq[ch]++;
    }
}

let keys = Object.keys(freq).sort();

let result = "";

for (let i = 0; i < keys.length; i++) {

    let ch = keys[i];

    result = result + ch + freq[ch];
}

console.log(result);
