//=============================================
// Chapter 17-20: ARRAYS AND LOOPS
//=============================================

// Multidimensional array ka matlab hai → ek array ke andar doosre arrays.
// "Empty" ka matlab → abhi andar data nahi dala, sirf structure banaya hai.

// Example 1: Sirf declare kiya (abhi value nahi di)
var arr;   

// Example 2: Declare + Initialize (empty array)
var arr = [];   

// Example 3: Multidimensional array (array ke andar array)
var arr = [[], []];  


//=============================================
// Q1: Ek empty 3x3 matrix banao
//=============================================
console.log("---------- Q1 ----------");

var arr = [[], [], []];
console.log(arr);


//=============================================
// Q2: Ek matrix banao aur values dalo
//=============================================
console.log("---------- Q2 ----------");

var arr = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [1, 0, 2, 1]
];
console.log(arr);


//=============================================
// Q3: 1 se 10 tak counting print karo
//=============================================
console.log("---------- Q3 ----------");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


//=============================================
// Q4: User se number aur length lo aur table banao
//=============================================
console.log("---------- Q4 ----------");

var table = +prompt("Kis number ka table chahiye?");
var length = +prompt("Table kitni length tak print kerna hai?");

for (let i = 1; i <= length; i++) {
    console.log(table + " x " + i + " = " + (table * i));
}


//=============================================
// Q5: Fruits array print karo
//=============================================
console.log("---------- Q5 ----------");

var fruits = ["apple", "banana", "grapes", "mango"];
for (let i = 0; i < fruits.length; i++) {
    console.log("Index " + i + " → " + fruits[i]);
}


//=============================================
// Q6: Different series print karo
//=============================================
console.log("---------- Q6 ----------");

// a. Counting
console.log("a. Counting (1 to 15)");
for (let i = 1; i <= 15; i++) {
    console.log(i);
}

// b. Reverse counting
console.log("b. Reverse Counting (10 to 1)");
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// c. Even numbers
console.log("c. Even Numbers (0 to 20)");
for (let i = 0; i <= 20; i += 2) {
    console.log(i);
}

// d. Odd numbers
console.log("d. Odd Numbers (1 to 19)");
for (let i = 1; i <= 19; i += 2) {
    console.log(i);
}

// e. Series
console.log("e. Series (2k to 20k)");
for (let i = 2; i <= 20; i += 2) {
    console.log(i + "k");
}


//=============================================
// Q7: Bakery item search
//=============================================
console.log("---------- Q7 ----------");

var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Bakery se kya search karna chahte ho?");

var found = false;

for (let i = 0; i < A.length; i++) {
    if (A[i] === userInput) {
        found = true;
        alert(userInput + " mil gaya index " + i + " pe.");
    }
}

if (!found) {
    alert("Sorry, " + userInput + " list me nahi mila.");
}


//=============================================
// Q8: Array me se sabse bada number find karo
//=============================================
console.log("---------- Q8 ----------");

var A = [24, 53, 78, 91, 12];
var largest = A[0];

for (let i = 0; i < A.length; i++) {
    if (A[i] > largest) {
        largest = A[i];
    }
}
console.log("Array items: " + A);
console.log("Sabse bara number hai: " + largest);


//=============================================
// Q9: Array me se sabse chhota number find karo
//=============================================
console.log("---------- Q9 ----------");

var A = [24, 53, 78, 91, 12];
var smallest = A[0];

for (let i = 0; i < A.length; i++) {
    if (A[i] < smallest) {
        smallest = A[i];
    }
}
console.log("Array items: " + A);
console.log("Sabse chhota number hai: " + smallest);


//=============================================
// Q10: 1 se 100 tak multiples of 5 print karo
//=============================================
console.log("---------- Q10 ----------");

for (let i = 1; i <= 100; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}




