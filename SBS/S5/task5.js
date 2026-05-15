// Q1)
let num = 10;
let text = "Hello";
let isTrue = true;

console.log(typeof num);
console.log(typeof text);
console.log(typeof isTrue);


// Q2)
let a = 10;
let b = 3;

console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.33...
console.log(a % b); // 1


// Q3)
let name = "Ali";
let age = 20;

console.log("my name is " + name + " and I am " + age + " years old");
console.log(`my name is ${name} and I am ${age} years old`);


// Q4)
let ageQ4 = 18; 
let id = true;

if (ageQ4 >= 18) {
    console.log("allowed");
} else {
    console.log("not allowed");
}


// Q5)
let score = 75;

if (score > 90) {
    console.log("excellent");
} else if (score > 60) {
    console.log("very good");
} else {
    console.log("failing");
}



// Q6)
function add(n1, n2) {
    console.log(n1 + n2);
}


// Q7)
let numbers1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers1.length; i++) {
    console.log(numbers1[i]);
}



// Q8)
let numbers2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

for (let i = 0; i < numbers2.length; i++) {
    if (numbers2[i] === 2) {
        console.log("even");
    } else {
        console.log("odd");
    }
}


// Q9)
let val1 = 5;
let val2 = "5";

if (val1 == val2) {
    console.log("True because == compares values only regardless of data type");
} else {
    console.log("False");
}


// Q10)
function checkNumber(number) {
    if (number > 0) {
        console.log("positive number");
    } else if (number === 0) {
        console.log("zero");
    } else {
        console.log("negative number");
    }
}