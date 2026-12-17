/*
# Assignment 1 - Nested-If-Else 

 Question 2: 

An e-commerce website provides discounts based on the cart value and user type.
The system should take cart value and user type (premium or regular) as input.
 If the cart value is greater than or equal to 5000, then check the user type. If the user is premium,
 apply a 20% discount; otherwise, apply a 10% discount. If the cart value is less than 5000,
then check if it is greater than or equal to 2000. If yes, apply a 5% discount; otherwise,
no discount is applied. Display the final payable amount.

Input:
Cart Value = 6000
User Type = Premium

Output:
Final Amount = 4800

*/

let cartValue = 6000;
let userType = "Premium";

let discount;
let finalAmount;

if (cartValue >= 5000) 
{
    if (userType == "Premium") 
        {
        discount = 20;
        }

    else {
        discount = 10;
         }
}
else 
{
    if (cartValue >= 2000) 
        {
        discount = 5;
        } 
    else 
        {
        discount = 0;
        }
}

finalAmount = cartValue - (cartValue * discount / 100);

console.log("Final Amount = " + finalAmount);