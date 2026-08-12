
// Question # 01

// var a = prompt("Enter Your number", "10");

// if (a > 0) {
//     alert("Positive Number");
// } else if (a < 0) {
//     alert("Negative Number");
// } else if (a !== 0) {
//     alert("Plese Enter a Valid number");
// } else {
//     alert("Zero");
// }

// <-----------X--------X---------X----->

// Question # 02

// var a = prompt("Enter Your Number", "18");

// if (a % 2 === 0) {
//     alert("Even Number");
// } else {
//     alert("Odd Number");
// }

// <-----------X--------X---------X----->

// Question # 03

// var a = prompt("Enter Your Age");

// if (a >= 18) {
//     alert("You are Eligible to vote");
// } else if (a < 18) {
//     alert("You are not Eligible to vote");
// } else {
//     alert("Plese Enter a Valid Age");
// }

// <-----------X--------X---------X----->

// Question # 04

// var num1 = 20

// var num2 = 15

// if (num1 > num2) {
//     alert(num1 + " is greater");
// } else {
//     alert(num2 + " is greater");
// }

// <-----------X--------X---------X----->

// Question # 05

// var num1 = 30

// var num2 = 10

// var num3 = 30

// if (num1 > num2 && num1 > num3) {
//     alert(num1 + " is greater");
// } else if (num2 > num1 && num2 > num3) {
//     alert(num2 + " is greater");
// } else if (num1 === num2 && num1 > num3) {
//     alert(num1 + " and " + num2 + " are equal and greater than " + num3);
// } else if (num1 === num3 && num1 > num2) {
//     alert(num1 + " and " + num3 + " are equal and greater than " + num2);
// } else if (num2 === num3 && num2 > num1) {
//     alert(num2 + " and " + num3 + " are equal and greater than " + num1);
// } else {
//     alert(num3 + " is greater");
// }

// <-----------X--------X---------X----->

// Question # 06

// var fruits = ["Apple", "Banana", "Mango"];

// fruits.push("Orange");

// console.log(fruits);

// <-----------X--------X---------X----->

// Question # 07

// var fruits = ["Apple", "Banana", "Mango", "Orange"];

// fruits.pop();

// console.log(fruits);

// <-----------X--------X---------X----->

// Question # 08

// var students = ["Ali", "Ahmed", "Hamza", "Usman"];

// students.shift();

// console.log(students);

// <-----------X--------X---------X----->

// Question # 09

// var students = ["Ahmed", "Hamza", "Usman"];

// students.unshift("Ali");

// console.log(students);

// <-----------X--------X---------X----->

// Question # 10

// var numbers = [10, 20, 30, 40, 50];

// if (numbers.includes(30)) {
//     alert("30 is Availble");
// } else {
//     alert("30 is Not Available");
// }

// <-----------X--------X---------X----->

// Question # 11

// for (var index = 1; index <= 10; index++) {
//     console.log(index);
// }

// <-----------X--------X---------X----->

// Question # 12

// for (var index = 1; index <= 20; index++) {
//     if (index % 2 === 0) {
//         console.log(index);
//     }
// }

// <-----------X--------X---------X----->

// Question # 13

// for (var index = 0; index <= 20; index++) {
//     if (index % 2 !== 0) {
//         console.log(index);
//     }
// }

// <-----------X--------X---------X----->

// Question # 14

// var fruits = ["Apple", "Banana", "Mango", "Orange"];

// for (var index = 0; index < fruits.length; index++) {
//     console.log(fruits[index]);
// }

// <-----------X--------X---------X----->

// Question # 15

// var numbers = [10, 20, 30, 40];

// var sum = 0;

// for (var index = 0; index < numbers.length; index++) {
//     sum = sum + numbers[index];
//     console.log(sum);
// }

// <-----------X--------X---------X----->

// Question # 16

// var numbers = [10, 15, 22, 31, 40, 55];

// var count = 0;

// for (var index = 0; index < numbers.length; index++) {
//     if (numbers[index] % 2 === 0) {
//         count++;
//     }
// }

// console.log(count)

// <-----------X--------X---------X----->

// Question # 17

// var numbers = [-5, 10, -2, 20, 0, 15];

// for (var index = 0; index < numbers.length; index++) {
//     if (numbers[index] > 0) {
//         console.log(numbers[index]);
//     }
// }

// <-----------X--------X---------X----->

// Question # 18

// var names = ["Ali", "Ahmed", "Hamza", "Usman"];

// for (var index = 0; index < names.length; index++) {
//     if (names[index].includes("Hamza")) {
//         alert(names[index] + " is Available");
//     }
// }

// <-----------X--------X---------X----->

// Question # 19

// var fruits = ["Apple", "Banana", "Mango", "Orange"];

// fruits.splice(2, 1);

// console.log(fruits);

// <-----------X--------X---------X----->

// Question # 20

// var fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

// var modifyArray = fruits.slice(1, 4);

// console.log(fruits);

// console.log(modifyArray);

// <-----------X--------X---------X----->

// Question # 21

// var marks = 75;

// if (marks >= 80) {
//     alert("A Grade");
// } else if (marks >= 70) {
//     alert("B Grade");
// } else if (marks >= 60) {
//     alert("C Grade");
// } else if (marks >= 50) {
//     alert("D Grade");
// } else {
//     alert("Fail");
// }

// <-----------X--------X---------X----->

// Question # 22

// var cart = ["Laptop", "Mouse", "Keyboard"];

// var add = cart.push("Headphones");

// var remove = cart.splice(1, 1);

// console.log(cart);

// <-----------X--------X---------X----->

// Question # 23

// var numbers = [10, 45, 23, 89, 34];

// var firstNumber = 10;

// for (var index = 0; index < numbers.length; index++) {
//     if (numbers[index] > firstNumber) {
//         firstNumber = numbers[index];
//     }    
// }

// alert("The largest number is: " + firstNumber);

// <-----------X--------X---------X----->

// Question # 24

// var numbers = [50, 12, 80, 5, 34];

// var firstNumber = 50;

// for (var index = 0; index < numbers.length; index++) {
//     if (numbers[index] < firstNumber) {
//         firstNumber = numbers[index];
//     }    
// }

// alert("The smallest number is: " + firstNumber);

// <-----------X--------X---------X----->

// Question # 25

// var names = ["Ali", "Ahmed", "Muhammad", "Usman"];

// for (var index = 0; index < names.length; index++) {
//     if (names[index].length >= 5) {
//         console.log(names[index] + " has 5 or more characters");
//     }
// }

// <-----------X--------X---------X----->

// Question # 26

// var products = ["Laptop", "Mobile", "Tablet", "Mouse", "Keyboard"];

// var searchProduct = "Mouse";

// var notFound = true;

// for (var index = 0; index < products.length; index++) {
//     if (searchProduct === products[index]) {
//         console.log("Product Found");
//         notFound = false;
//         break;
//     }
// } 

// if (notFound) {
//     alert("Product Not Found");
// }

// <-----------X--------X---------X----->

// Question # 27

// var numbers = [10, 20, 10, 30, 20, 40];

// var newArray = [];

// for (var index = 0; index < numbers.length; index++) {
//     if (newArray.includes(numbers[index])) {
        
//     } else {
//         newArray.push(numbers[index]);  
//     }
// }

// console.log(newArray);

// <-----------X--------X---------X----->

// Question # 28

// var numbers = [1, 2, 3, 4, 5];

// var newArray = [];

// for (let index = numbers.length; index >= 0; index--) {
//     newArray.push(numbers[index]);
// }

// console.log(newArray);

// <-----------X--------X---------X----->

// Question # 29

// var prices = [100, 250, 50, 300];

// var sum = 0;

// var notDiscount = true;

// for (var index = 0; index < prices.length; index++) {
//     sum = sum + prices[index];
//     if (sum > 500) {
//         console.log("You got Discount");
//         notDiscount = false;
//         break;
//     }
// }

// if (notDiscount) {
//     console.log("No Discount");
// }

// <-----------X--------X---------X----->

// Question # 30

// var students = ["Ali", "Ahmed", "Hamza", "Usman"];

// students.unshift("Bilal");

// students.push("Hassan");

// students.splice(1, 1);

// for (var index = 0; index < students.length; index++) {
//     console.log(students[index]);
// }

// var search = students.includes("Hamza")

// console.log(students.length);

