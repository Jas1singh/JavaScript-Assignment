/*
# Assignment 1 - Nested-If-Else 

 Question 8: 

A warehouse management system needs to identify the highest stock level among six different storage units to prioritize dispatch.
 The system should take the quantity of items stored in six units as input. It should compare all six values using nested conditions
 and determine which unit has the maximum stock. Display the highest stock value among all six units.

Input:
Unit1 = 120
Unit2 = 450
Unit3 = 300
Unit4 = 275
Unit5 = 500
Unit6 = 390

Output:
Highest Stock = 500 

do with javascript
*/

let unit1 = 120;
let unit2 = 450;
let unit3 = 300;
let unit4 = 275;
let unit5 = 500;
let unit6 = 390;

let highest;

if (unit1 > unit2) 
{
    if (unit1 > unit3) 
    {
        if (unit1 > unit4) 
        {
            if (unit1 > unit5) 
            {
                if (unit1 > unit6) 
                {
                    highest = unit1;
                } 
                else 
                {
                    highest = unit6;
                }
            } 
            else 
            {
                if (unit5 > unit6) 
                {
                    highest = unit5;
                } 
                else 
                {
                    highest = unit6;
                }
            }
        } 
        else 
        {
            if (unit4 > unit5) 
            {
                if (unit4 > unit6) 
                {
                    highest = unit4;
                } 
                else 
                {
                    highest = unit6;
                }
            } 
            else 
            {
                if (unit5 > unit6) 
                {
                    highest = unit5;
                } 
                else 
                {
                    highest = unit6;
                }
            }
        }
    } 
    else 
    {
        if (unit3 > unit4) 
        {
            if (unit3 > unit5) 
            {
                if (unit3 > unit6) 
                {
                    highest = unit3;
                } 
                else 
                {
                    highest = unit6;
                }
            } 
            else 
            {
                if (unit5 > unit6) 
                {
                    highest = unit5;
                } 
                else 
                {
                    highest = unit6;
                }
            }
        } 
        else 
        {
            if (unit4 > unit5) 
            {
                if (unit4 > unit6) 
                {
                    highest = unit4;
                } 
                else 
                {
                    highest = unit6;
                }
            } 
            else 
            {
                if (unit5 > unit6) 
                {
                    highest = unit5;
                } 
                else 
                {
                    highest = unit6;
                }
            }
        }
    }
} 
else 
{
    if (unit2 > unit3) 
    {
        if (unit2 > unit4) 
        {
            if (unit2 > unit5) 
            {
                if (unit2 > unit6) 
                {
                    highest = unit2;
                } 
                else 
                {
                    highest = unit6;
                }
            } 
            else 
            {
                if (unit5 > unit6) 
                {
                    highest = unit5;
                } 
                else 
                {
                    highest = unit6;
                }
            }
        } 
        else 
        {
            if (unit4 > unit5) 
            {
                if (unit4 > unit6) 
                {
                    highest = unit4;
                } 
                else 
                {
                    highest = unit6;
                }
            } 
            else 
            {
                if (unit5 > unit6) 
                {
                    highest = unit5;
                } 
                else 
                {
                    highest = unit6;
                }
            }
        }
    } 
    else 
    {
        if (unit3 > unit4) 
        {
            if (unit3 > unit5) 
            {
                if (unit3 > unit6) 
                {
                    highest = unit3;
                } 
                else 
                {
                    highest = unit6;
                }
            } 
            else 
            {
                if (unit5 > unit6) 
                {
                    highest = unit5;
                } 
                else 
                {
                    highest = unit6;
                }
            }
        } 
        else 
        {
            if (unit4 > unit5) 
            {
                if (unit4 > unit6) 
                {
                    highest = unit4;
                } 
                else 
                {
                    highest = unit6;
                }
            } 
            else 
            {
                if (unit5 > unit6) 
                {
                    highest = unit5;
                } 
                else 
                {
                    highest = unit6;
                }
            }
        }
    }
}

console.log("Highest Stock = " + highest);