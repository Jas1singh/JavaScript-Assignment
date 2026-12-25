/*
# Assignment 5 - String Pattern Analysis Using Loops and Conditions 

Question 7: Enterprise Password Pattern Strength Analyzer

A cybersecurity company wants to validate advanced passwords.

Conditions:

1. Minimum 10 characters.
2. At least 1 uppercase letter.
3. At least 1 lowercase letter.
4. At least 1 digit.
5. At least 1 special character.
6. No consecutive repeating characters.
7. No spaces allowed.

Input 1:
Pyth@n1234

Output 1:
Strong Password

Input 2:
Paaass@12

Output 2:
Weak Password
*/

let password = "Pyth@n1234";

let upper = false;
let lower = false;
let digit = false;
let special = false;
let valid = true;

if (password.length < 10) {
    valid = false;
}

for (let i = 0; i < password.length; i++) {

    let ch = password[i];

    if (ch >= 'A' && ch <= 'Z') {
        upper = true;
    }
    else if (ch >= 'a' && ch <= 'z') {
        lower = true;
    }
    else if (ch >= '0' && ch <= '9') {
        digit = true;
    }
    else if (ch === ' ') {
        valid = false;
    }
    else {
        special = true;
    }

    if (i > 0 && ch === password[i - 1]) {
        valid = false;
    }
}

if (upper && lower && digit && special && valid) {
    console.log("Strong Password");
}
else {
    console.log("Weak Password");
}
