// ===========================
// Chapter 6 - MATH EXPRESSIONS
// ===========================

// Part 1 - Arithmetic with a number
var num = 10;
document.write("The number is: " + num + "<br>");
document.write("After addition: " + (num + 5) + "<br>");
document.write("After subtraction: " + (num - 3) + "<br>");
document.write("After multiplication: " + (num * 2) + "<br>");
document.write("After division: " + (num / 2) + "<br>");
document.write("<hr>");

// Part 2 - Pre/Post increment example
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
document.write("Result of expression: " + result + "<br>");
document.write("<hr>");

// Part 3 - Greeting user
var userName = prompt("Enter your name:");
alert("Hello " + userName + "! Welcome 😊");

// Part 4 - Multiplication table
var tableNum = prompt("Enter a number for table:", 5);
document.write("<h2>Multiplication Table of " + tableNum + "</h2>");
for (var i = 1; i <= 10; i++) {
    document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
document.write("<hr>");

// Part 5 - Marks & Percentage
var sub1 = prompt("Enter first subject name:");
var sub2 = prompt("Enter second subject name:");
var sub3 = prompt("Enter third subject name:");

var totalMarks = 100;

var marks1 = +prompt("Enter marks for " + sub1);
var marks2 = +prompt("Enter marks for " + sub2);
var marks3 = +prompt("Enter marks for " + sub3);

var obtained = marks1 + marks2 + marks3;
var percentage = (obtained / (totalMarks * 3)) * 100;

document.write("<h2>Result</h2>");
document.write("<table border='1' cellpadding='5'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>" + totalMarks + "</td><td>" + marks1 + "</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + totalMarks + "</td><td>" + marks2 + "</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + totalMarks + "</td><td>" + marks3 + "</td></tr>");
document.write("</table>");
document.write("<h3>Total: " + obtained + " / 300</h3>");
document.write("<h3>Percentage: " + percentage + "%</h3>");

