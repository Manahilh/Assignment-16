// 1: Create an empty multidimensional array (array of arrays)
var multiArray = [
    [],
    [],
    []
];
console.log("multiArray:", multiArray);

// 2: Create a multidimensional array representing the given matrix
var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

console.log("matrix rows:");
for (var i = 0; i < matrix.length; i++) {
    console.log(matrix[i]);
}

// 3: Print numeric counting from 1 to 10
console.log("Counting 1 to 10:");
for (var i = 1; i <= 10; i++) {
    console.log(i);
}

// 4: Ask user for the number for multiplication table
var number = +prompt("Enter a number to show its multiplication table:");
var length = +prompt("Enter length of multiplication table:");

document.write("<h3>Multiplication table of " + number + "</h3>");
document.write("Length: " + length + "<br><br>");

for (var i = 1; i <= length; i++) {
    document.write(number + " x " + i + " = " + (number * i) + "<br>");
}

// 5: Declaring the fruits array
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

document.write("<br>");
for (var i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}

document.write("<br>");
for (var i = 0; i < fruits.length; i++) {
    document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}

// 6: Generate the following series

// a. Counting
document.write("<br><b>Counting:</b><br>");
for (var i = 1; i <= 15; i++) {
    document.write(i + ", ");
}
document.write("<br><br>");

// b. Reverse counting
document.write("<b>Reverse counting:</b><br>");
for (var i = 10; i >= 1; i--) {
    document.write(i + ", ");
}
document.write("<br><br>");

// c. Even numbers
document.write("<b>Even:</b><br>");
for (var i = 0; i <= 20; i += 2) {
    document.write(i + ", ");
}
document.write("<br><br>");

// d. Odd numbers
document.write("<b>Odd:</b><br>");
for (var i = 1; i <= 19; i += 2) {
    document.write(i + ", ");
}
document.write("<br><br>");

// e. Series 2k format
document.write("<b>Series:</b><br>");
for (var i = 2; i <= 20; i += 2) {
    document.write(i + "k, ");
}
document.write("<br><br>");

// 7: Bakery items array
var bakery = ["cake", "apple pie", "cookie", "chips", "patties"];
var userItemRaw = prompt("Welcome to ABC Bakery. What do you want to order?");
if (userItemRaw) {
    var userItem = userItemRaw.toLowerCase();
    var found = false;
    for (var i = 0; i < bakery.length; i++) {
        if (userItem === bakery[i]) {
            found = true;
            document.write(userItem + " is <b>available</b> at index " + i + " in our bakery");
            break;
        }
    }
    if (!found) {
        document.write("We are sorry. " + userItem + " is <b>not available</b> in our bakery");
    }
} else {
    document.write("No bakery item requested.<br>");
}

// 8: Find the largest number in array
var arrForLargest = [24, 53, 78, 91, 12];
var largest = arrForLargest[0];
for (var i = 1; i < arrForLargest.length; i++) {
    if (arrForLargest[i] > largest) {
        largest = arrForLargest[i];
    }
}
document.write("<br><br>Array items: " + arrForLargest + "<br>");
document.write("The largest number is " + largest + "<br>");

// 9: Find the smallest number in the array (reuse same array but different variable names)
var arrForSmallest = [24, 53, 78, 91, 12];
var smallest = arrForSmallest[0];
for (var i = 1; i < arrForSmallest.length; i++) {
    if (arrForSmallest[i] < smallest) {
        smallest = arrForSmallest[i];
    }
}
console.log("Array items (smallest):", arrForSmallest.join(", "));
console.log("The smallest number is", smallest);
document.write("The smallest number is " + smallest + "<br>");

// 10: Print multiples of 5 from 1 to 100
document.write("<br>Multiples of 5 from 1 to 100:<br>");
for (var i = 1; i <= 100; i++) {
    if (i % 5 === 0) {
        console.log(i);
        document.write(i + (i < 100 ? ", " : ""));
    }
}
