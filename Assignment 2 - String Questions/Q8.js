/*
# Assignment 2 - String Questions 

Question 8:

Find the character with the second highest frequency
in a given string.

Conditions:
1. Work for uppercase and lowercase letters.
2. Ignore spaces.
3. If no second highest frequency exists, print:
   Second highest repeating character not found

Input:
aaabbbbccddeee

Output:
e

*/

let string = "aaabbbbccddeee";

string = string.toLowerCase();

let characters = "";

for (let i = 0; i < string.length; i++) {
    if (string[i] != " " && !characters.includes(string[i])) {
        characters = characters + string[i];
    }
}

let first = 0;
let second = 0;
let result = "";

for (let i = 0; i < characters.length; i++) {
    let count = 0;

    for (let j = 0; j < string.length; j++) {
        if (characters[i] == string[j]) 
        {
            count++;
        }
    }

    if (count > first) {
        second = first;
        first = count;
    }

    else if (count < first && count > second) 
    {
        second = count;
    }
}

for (let i = 0; i < characters.length; i++) {
    let count = 0;

    for (let j = 0; j < string.length; j++) {
        if (characters[i] == string[j]) {
            count++;
        }
    }

    if (count == second && second > 0) {
        result = characters[i];
        break;
    }
}

if (second == 0) {
    console.log("Second highest repeating character not found");
} 
else {
    console.log(result);
}