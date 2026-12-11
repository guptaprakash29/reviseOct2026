let arr = [1, 2, 3, 4, 5];
let arrpush = arr.push(1, "A", ["x", "y", "z"]); //Returns the new length of the array, not the modified array.
console.log(arrpush);
console.log(arr);
let val = arr.pop();
let val1 = arr.pop();
let val2 = arr.pop();
let val3 = arr.pop();
console.log(val);
console.log(val1);
console.log(val2);
console.log(val3);
console.log(arr);

let arrunshift = arr.unshift(1, 2, "x", ["m", "n", "o"]);
console.log(arrunshift);
console.log(arr);
let arrshift = arr.shift();
let arrshift1 = arr.shift();
let arrshift2 = arr.shift();
console.log(arr);
console.log(arrshift);
console.log(arrshift1);
console.log(arrshift2);

// Removing Elements
let arrsplice = arr.splice(2, 3);
console.log(arr); // ['A', 'B']
console.log(arrsplice); // ['C', 'D', 'E']

// Adding Elements
let arrsplice1 = arr.splice(1, 0, 1);
console.log(arr); // ['A', 1, 'B', 'C', 'D', 'E']
console.log(arrsplice1); //[]

// Replacing Elements
let arrsplice2 = arr.splice(2, 3, "1");
console.log(arr); //['A', 'B', '1']
console.log(arrsplice2); //['C', 'D', 'E']

let arrslice = arr.slice(1);
console.log(arr);
console.log(arrslice);

arr.forEach(function (value, index) {
  arr[index] = value * 10;
});
console.log(arr);

let arrforEach = arr.forEach((value, index) => {
  arr[index] = value + 10;
});
console.log(arr); //[11, 12, 13]
console.log(arrforEach); //undefined

let arrmap = arr.map(function (value, index, array) {
  return value + 10;
});
console.log(arr);
console.log(arrmap);

let arrmap1 = arr.map((value) => {
  return value + 10;
});
console.log(arr);
console.log(arrmap1);

let arrmap2 = arr.map((value) => value + 10);
console.log(arr);
console.log(arrmap2);

let arrmap3 = arr.map((value) => value + 10).filter((value) => value > 12);

console.log(arr);
console.log(arrmap3);

let arrindexOf = arr.indexOf(2, 3);
console.log(arr);
console.log(arrindexOf);

const arr1 = [1, 2, 3];
const arr2 = ["a", "b"];
const arr3 = [true, false, null, undefined];
const arrconcat = arr.concat(arr1).concat(arr2);
const concatValue = arr.concat("A", "B");
console.log(arr);
console.log(arr1);
console.log(arr2);
console.log(arrconcat);
console.log(concatValue);

const arr4 = [1, 2, 3];
arr.reverse();
console.log(arr);

let str1 = "Hello";
let strreverse = str1.split("").reverse().join("");
console.log(str1);
console.log(strreverse);

const arr5 = [300, 40, 20, 100];
const arr6 = ["D", "A", "C", "B"];
arr6.sort();
arr5.sort((a, b) => b - a);
console.log(arr5);
console.log(arr6);

let arr7 = [20, 15, 30, 13, 24];
let arrfilter = arr7.filter((val) => {
  return val % 2 == 0;
});
let arrfilter1 = arr7.filter((val) => val % 2 != 0);

let arrfilter2 = arr7.filter(function (val) {
  return val >= 20;
});
console.log(arr7);
console.log(arrfilter);
console.log(arrfilter1);
console.log(arrfilter2);
console.log(arr7);

const arr8 = [10, 20, 30, 20];
let resultfind = arr8.find((value) => value == 200);
let resultfindindex = arr8.findIndex((value) => value == 20);
let resultfindLastIndex = arr8.findLastIndex((value) => value == 20);
console.log(arr8);
console.log(resultfind);
console.log(resultfindindex);
console.log(resultfindLastIndex);

let str = "Hello World Progra,mming";

let strsplitval = str.split(/,/);
let strsplitval1 = str.split("");
let strsplitval2 = str.split(" ");
console.log(str);
console.log(strsplitval);
console.log(strsplitval1);
console.log(strsplitval2);
console.log(str);

let arr9 = [1, 2, 3, 4, 5];
let arrjoin = arr9.join();
let arrjoin1 = arr9.join("");
let arrjoin2 = arr9.join(" ");
let arrjoin3 = arr9.join(" and ");
console.log(arr9);
console.log(arrjoin);
console.log(arrjoin1);
console.log(arrjoin2);
console.log(arrjoin3);
