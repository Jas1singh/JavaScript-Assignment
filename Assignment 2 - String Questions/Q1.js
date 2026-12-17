/*
# Assignment 2 - String Questions 

Question 1:

A private bank wants to clean customer data by removing all
special characters. Keep only alphabets, numbers and spaces.
Store the cleaned value back into the original string variable.

Input:
Deepika@@ Padukone!! 123

Output:
Deepika Padukone 123
*/

let string = "Deepika@@ Padukone!! 123";

let result = "";

for (let i = 0; i < string.length; i++) {
    let ch = string[i];

    if ((ch >= 'A' && ch <= 'Z') ||
        (ch >= 'a' && ch <= 'z') ||
        (ch >= '0' && ch <= '9') ||
        ch == " ") {
        result = result + ch;
    }
}

string = result;

console.log(string);