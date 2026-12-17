/*
# Assignment 1 - Nested-If-Else 

 Question 6: 

A movie theatre calculates ticket prices based on age, show time, and day type.
 The system should take age, show time (morning/evening), and day type (weekday/weekend) as input.
If the age is less than 18, then check the show time. If the show time is morning, ticket price is 100; otherwise, ticket price is 150.
 If the age is 18 or above, then check the show time. If the show time is evening,
then check the day type. If it is weekend, ticket price is 300; otherwise, 250.
 If the show time is not evening, ticket price is 200. Display the ticket price.

Input:
Age = 25
Show Time = evening
Day = weekend

Output:
Ticket Price = 300

*/

let age = 25;
let showTime = "evening";
let day = "weekend";

let ticketPrice;

if (age < 18) 
{
    if (showTime == "morning") 
    {
        ticketPrice = 100;
    } 
    else 
    {
        ticketPrice = 150;
    }
} 
else 
{
    if (showTime == "evening") 
    {
        if (day == "weekend") 
        {
            ticketPrice = 300;
        } 
        else 
        {
            ticketPrice = 250;
        }
    } 
    else 
    {
        ticketPrice = 200;
    }
}

console.log("Ticket Price = " + ticketPrice);