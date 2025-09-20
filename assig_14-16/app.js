//=============================================
// Chapter 12-13: ARRAYS
//=============================================

// Q1: Empty array (Literal notation)
document.write("<h3>Q1</h3>");
var students = [];
document.write("Empty array (literal): " + students + "<br>");

// Q2: Empty array (Object notation)
document.write("<h3>Q2</h3>");
var students2 = new Array();
document.write("Empty array (object): " + students2 + "<br>");

// Q3: Strings array
document.write("<h3>Q3</h3>");
var names = ["Ali", "Sara", "Karachi"];
document.write(names + "<br>");

// Q4: Numbers array
document.write("<h3>Q4</h3>");
var numbers = [10, 20, 30, 40, 50];
document.write(numbers + "<br>");

// Q5: Boolean array
document.write("<h3>Q5</h3>");
var flags = [true, false, true, false];
document.write(flags + "<br>");

// Q6: Mixed array
document.write("<h3>Q6</h3>");
var mix = ["Laptop", 85000, true, "Charger", 2500, false];
document.write(mix + "<br>");

// Q7: Education Qualifications
document.write("<h3>Q7</h3>");
var education = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
for (var i = 0; i < education.length; i++) {
    document.write((i + 1) + ") " + education[i] + "<br>");
}

// Q8: Students names, scores and percentage
document.write("<h3>Q8</h3>");
var studentNames = ["Ali", "Ahmed", "Sana"];
var scores = [320, 450, 390];
var totalMarks = 500;

for (var i = 0; i < studentNames.length; i++) {
    var percentage = (scores[i] / totalMarks) * 100;
    document.write("Score of " + studentNames[i] + " is " + scores[i] +
        ". Percentage: " + percentage + "%<br>");
}

// Q9: Colors Array
document.write("<h3>Q9</h3>");
var colors = ["Red", "Blue", "Green"];
document.write("Initial colors: " + colors + "<br><br>");

var beginColor = prompt("Add color at beginning:");
colors.unshift(beginColor);
document.write("After adding at beginning: " + colors + "<br>");

var endColor = prompt("Add color at end:");
colors.push(endColor);
document.write("After adding at end: " + colors + "<br>");

colors.unshift("Purple", "Mango");
document.write("After adding two at beginning: " + colors + "<br>");

colors.shift();
document.write("After deleting first color: " + colors + "<br>");

colors.pop();
document.write("After deleting last color: " + colors + "<br>");

// fresh array for splice example
var colors2 = ["Red", "Blue", "Green"];
var indexAdd = +prompt("Index to add color:");
var colorAdd = prompt("Color name:");
colors2.splice(indexAdd, 0, colorAdd);
document.write("After adding at specific index: " + colors2 + "<br>");

var colors3 = ["Red", "Green", "Blue", "Yellow", "Purple"];
document.write("Original colors: " + colors3 + "<br>");
var index = +prompt("Index to delete from:");
var count = +prompt("How many colors to delete?");
colors3.splice(index, count);
document.write("After deletion: " + colors3 + "<br>");

// Q10: Sorting scores
document.write("<h3>Q10</h3>");
var marks = [8, 7, 5, 2, 4];
document.write("Original scores: " + marks + "<br>");
marks.sort(function (a, b) { return a - b; });
document.write("Sorted scores: " + marks + "<br>");

// Q11: Cities
document.write("<h3>Q11</h3>");
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
document.write("Original cities: " + cities + "<br>");
var selectedCity = cities.slice(0, 3);
document.write("Selected cities: " + selectedCity + "<br>");

// Q12: Array to string
document.write("<h3>Q12</h3>");
var arr = ["This", "is", "my", "cat"];
document.write("Array: " + arr + "<br>");
var sentence = arr.join(" ");
document.write("Joined string: " + sentence + "<br>");

// Q13: FIFO
document.write("<h3>Q13</h3>");
var fifo = [];
fifo.push("Keyboard", "Mouse", "Printer", "Laptop");
document.write("FIFO Output:<br>");
document.write(fifo.shift() + "<br>");
document.write(fifo.shift() + "<br>");
document.write(fifo.shift() + "<br>");
document.write(fifo.shift() + "<br>");

// Q14: LIFO
document.write("<h3>Q14</h3>");
var lifo = [];
lifo.push("Keyboard", "Mouse", "Printer", "Laptop");
document.write("LIFO Output:<br>");
document.write(lifo.pop() + "<br>");
document.write(lifo.pop() + "<br>");
document.write(lifo.pop() + "<br>");
document.write(lifo.pop() + "<br>");

// Q15: Dropdown
document.write("<h3>Q15</h3>");
var phones = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for (var i = 0; i < phones.length; i++) {
    document.write("<option>" + phones[i] + "</option>");
}
document.write("</select>");


