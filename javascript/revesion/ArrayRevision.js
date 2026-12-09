/*
const arr = [1, 2, 3, 4, 5];
const arr1 = Array(1, 2, 3);
console.log(arr);
console.log(arr1);

// const arr3 = [];
// const arr3 = [];
const arr3 = Array();

console.log(arr3);
arr3[0] = "Prash";
arr3[1] = 26;
arr3[2] = true;
console.log(arr3);


fruits.push("potato", "onion", "brinjal", "chilly");
const arrVal = fruits.pop();
console.log(arrVal, typeof arrVal);
fruits.unshift("onion", "carrot", "pea");
fruits.unshift("potato");
fruits.unshift("chilly");
const arrVal = fruits.shift();
console.log(arrVal);

let frRemove = fruits.splice(1, 2); // ['apple', 'papaya', 'cherry', 'pineapple']
fruits.splice(2, 0, "onion"); //['apple', 'mango', 'onion', 'grapesh', 'papaya', 'cherry', 'pineapple']
let upFruits = fruits.splice(0, 4, "onion"); // ['onion', 'cherry', 'pineapple']
console.log(frRemove);
console.log(upFruits);

let spliceFruit = fruits.splice(1, 3);
let sliceFruitsPositive = fruits.slice(1);
let spliceFruitsNegative = fruits.slice(-1);
console.log(spliceFruit);
console.log(sliceFruitsPositive);
console.log(spliceFruitsNegative);

fruits.forEach(function (fruit, index, arr) {
  console.log(index + ": " + fruit + "=" + arr);
});

fruits.forEach((fruit, index) => {
  console.log(`${index}: ${fruit}`);
});

fruits.map((fruit, index) => {
  console.log(`${index}: ${fruit}`);
});

const arr1 = [1, 2, 3];
let newarr = arr1.map((value) => value + 10);
console.log(arr1);
console.log(newarr);
//[11, 12, 13]

let numbers = [1, 2, 3, 4, 5];
let result = numbers.map((num) => num * 2).filter((num) => num > 5);
console.log(result); // [6, 8, 10]


let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6, 7, 8, 9, 10];
let arr3 = [20, 30, 40, 50];

let newArr = arr1.concat(arr2);
let newArr1 = arr2.concat(arr1);
let newArr3 = arr1.concat(arr2, arr3);

let newFruits = fruits.concat(20, 30);
console.log(newArr);
console.log(newArr1);
console.log(newArr3);
console.log(newFruits);



let index = fruits.indexOf("grapesh");
console.log(index);



let arr = [1, 2, 3, 4, 5];
console.log(arr);
arr.reverse();
console.log(arr);

let str = "hello";
let revStr = str.split("").reverse().join("");
console.log(str);
console.log(revStr);


let numbers = [4, 200, 50, 1, 3];
numbers.sort((a, b) => a - b);
console.log(numbers); //[1, 3, 4, 50, 200]

numbers.sort();
console.log(numbers); // [1, 200, 3, 4, 50]


const arr = [2, 5, 10, 3, 13];
let evenarr = arr.filter((num) => num % 2 == 0);
let greterindex = arr.filter((value, index) => index > 3);
console.log(arr);
console.log(evenarr);
console.log(greterindex);


const arr = [2, 5, 10, 3, 13];
let indexOf = arr.indexOf(13);
// let sort = arr.sort((a, b) => a - b);
let filter = arr.filter((num) => num % 2 == 0);
let findarr = arr.find((num) => num % 2 == 0);
let findindexarr = arr.findIndex((num) => num % 2 == 0);
let findlastindexarr = arr.findLastIndex((num) => num < 10);
console.log(arr);
console.log(indexOf);
// console.log(sort);
console.log(filter);
console.log(findarr);
console.log(findindexarr);
console.log(findlastindexarr);


const str = "Hello,World";
const newarr = str.split(/,/);
console.log(newarr);

const fruits = ["aaple", "mango", "grapesh"];

let joinarr = fruits.join();
console.log(joinarr, typeof joinarr);
*/
