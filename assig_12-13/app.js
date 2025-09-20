//=============================================
// Chapter 12-13 - IF…ELSE & ELSE IF STATEMENT
//=============================================

// Q1: Check whether input is Number, Uppercase Letter, or Lowercase Letter
var char = prompt("Koi bhi letter ya number likho:");
var code = char.charCodeAt(0);

if (code >= 48 && code <= 57) {
    alert("Ye ek NUMBER hai");
} else if (code >= 65 && code <= 90) {
    alert("Ye ek UPPERCASE letter hai");
} else if (code >= 97 && code <= 122) {
    alert("Ye ek lowercase letter hai");
} else {
    alert("Ye na number hai, na letter hai");
}

// Q2: Compare Two Integers
var num1 = +prompt("Pehla number likho (integer):");
var num2 = +prompt("Doosra number likho (integer):");

if (num1 > num2) {
    alert(num1 + " bara hai");
} else if (num2 > num1) {
    alert(num2 + " bara hai");
} else {
    alert("Dono barabar hain");
}

// Q3: Positive, Negative or Zero
var num = +prompt("Koi bhi number likho:");

if (num > 0) {
    alert("Ye POSITIVE number hai");
} else if (num < 0) {
    alert("Ye NEGATIVE number hai");
} else {
    alert("Ye ZERO hai");
}

// Q4: Vowel or Consonant
var letter = prompt("Koi bhi ek letter likho:");
if (letter === "A" || letter === "E" || letter === "I" || letter === "O" || letter === "U" ||
    letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
    alert("True → " + letter + " ek vowel hai");
} else {
    alert("False → " + letter + " ek vowel nahi hai");
}

// Q5: Password Match
var correctPassword = "hussain12345";
var userPassword = prompt("Apna Password likho:");

if (!userPassword) {
    alert("Please enter your password");
} else if (userPassword === correctPassword) {
    alert("Correct Password");
} else {
    alert("Incorrect Password");
}

// Q6: Time-based Greeting
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good Day";
} else {
    greeting = "Good Evening";
}
alert(greeting);

// Q7: Convert 24-hour time to Greeting
var time = +prompt("24 Hour format time likho (0000 - 2359):");

if (time >= 0 && time < 1200) {
    alert("Good Morning!");
} else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon!");
} else if (time >= 1700 && time < 2100) {
    alert("Good Evening!");
} else if (time >= 2100 && time <= 2359) {
    alert("Good Night!");
} else {
    alert("Invalid Time!");
}

