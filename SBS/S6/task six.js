
let numbers = [10, 5, 8, 12, 7, 3, 15, 20, 6, 9];
numbers.push(11);
console.log(numbers);


numbers.splice(0, 1);
console.log(numbers);


numbers[2] = 14;
console.log(numbers);


let temp = numbers.slice(0, 3);
console.log(temp);

numbers.sort((a, b) => a - b);
console.log(numbers);





for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i] * 2);
}


let evenArray = [];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        evenArray.push(numbers[i]);
    }
}
console.log(evenArray);






let countFive = 0;
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 5) countFive++;
}
console.log(countFive);




let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
console.log(sum);





let j = 0;
while (j < numbers.length) {
    console.log(numbers[j]);
    j++;
}







let names = ["Ahmed", "Sara", "Mona", "Omar", "Hassan", "Laila", "Khaled", "Yara"];
names.unshift("Tamer");
console.log(names);

names[1] = "Huda";
console.log(names);

temp = names.slice(-2);
console.log(temp);



let names_sorted = names.slice();
names_sorted.sort();
console.log(names_sorted);





for (let i = 0; i < names.length; i++) {
    for (let k = 0; k < names[i].length; k++) {
        if (names[i][k].toLowerCase() === "a") {
            console.log(names[i]);
            break;
        }
    }
}

for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}





j = 0;
do {
    console.log(names[j]);
    j++;
} while (j < names.length);





let names_splice = names.slice();
names_splice.splice(0, 4); 
console.log(names_splice);

names_slice = names.slice(2, 6);
console.log(names_slice);





let cars = ["Toyota", "BMW", "Mercedes", "Hyundai", "Kia", "Audi", "Ford"];


cars.pop();
console.log(cars);





cars.splice(3, 1);
console.log(cars);




cars.splice(2, 0, "Chevrolet");
console.log(cars);





let cars_slice1 = cars.slice(1, 4);
console.log(cars_slice1);




let cars_slice2 = cars.slice(1, 6);
console.log(cars_slice2);



cars.sort();
cars.reverse();

            console.log(cars);





let index = -1;
for (let i = 0; i < cars.length; i++) {
    if (cars[i] === "Mercedes") {
        index = i;
        break;
    }
}
console.log(index);




j = 0;
while (true) {
    console.log(cars[j]);
    if (cars[j] === "Kia") break;
    j++;
}





let nestedArray = [[1, 2, 3], ["a", "b", "c"], [true, false]];

nestedArray[1][1] = "x";
console.log(nestedArray);



nestedArray.push([4, 5, 6]);
console.log(nestedArray);



nestedArray.pop();
console.log(nestedArray);




for (let i = 0; i < nestedArray.length; i++) {
    for (let k = 0; k < nestedArray[i].length; k++) {
        console.log(nestedArray[i][k]);
    }
}

                       console.log(nestedArray[1][2]);

let bigNumbers = [100, 250, 50, 75, 300, 150, 400, 225];




let length = 0;
for (const num of bigNumbers) length++;
console.log(length);





let newArray = [];
for (let i = 0; i < length; i++) newArray.push(bigNumbers[i]);
for (let i = 0; i < numbers.length; i++) newArray.push(numbers[i]);
console.log(newArray);
