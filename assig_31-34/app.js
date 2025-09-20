// // =============================================
// // Chapter 31-34: DATE METHODS
// // =============================================

// // Q1 - current date/time ka object banao
// document.writeln("-----------------Q1-----------------<br>");

// // 1) Current date & time ka object
// var now = new Date();
// document.writeln("Today is Date: " + now.toLocaleString() + "<br>");

// // Q2 - Show current month in words
// document.writeln("-----------------Q2-----------------<br>");

// // Step 1: Current date ka object banao
// var now = new Date();

// // Step 2: Months ka ek array banao (0 = January ... 11 = December)
// var months = [
//     "January", "February", "March", "April", "May", "June",
//     "July", "August", "September", "October", "November", "December"
// ];

// // Step 3: getMonth() se current month ka index number lo (0-11)
// var monthIndex = months[now.getMonth()];

// // Step 5: Alert box me month ka naam show karo
// alert("Month name in words: " + monthIndex);

// // Q3 - Show current day in words 3 letters
// document.writeln("-----------------Q3-----------------<br>");

// // Step 1: Current date ka object banao
// var now = new Date();

// // Step 2: days ka ek array banao (0 = sun ... 6 = sat)
// var days = ["Sunday", "Monday", "Tuesday", "Wednesday",
//     "Thursday", "Friday", "Saturday"
// ];

// // Step 3: getday() se current day ka index number lo (0-6)
// var dayIndex = days[now.getDay()];


// // start ke 3 letter nikale ga
// var spile = dayIndex.slice(0, 3);

// // Step 5: Alert box me day ka naam show karo
// alert("Today is: " + spile);


// Q4 - Show "It’s Fun day" if today is Saturday or Sunday
document.writeln("-----------------Q4-----------------<br>");

var now = new Date();

var days = ["Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

var dayIndex = now.getDay();

if (dayIndex == 0 || dayIndex == 6) {
    alert("It,s fun day")
}
else{
    alert("Today is: " + days[dayIndex])
}

// Q5: First or Last days of the month
document.writeln("-----------------Q5-----------------<br>");

// Current date lena
var now = new Date();

// Date number nikalna (1–31)
var date = now.getDate();

// Condition check karna
if (date < 16) {
    alert("First fifteen days of the month");
} else {
    alert("Last days of the month");
}

