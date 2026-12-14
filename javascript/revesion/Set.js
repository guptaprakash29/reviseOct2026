//A Set in JavaScript is a collection of unique values.

let num = 20;
let arr = ["A", "B", "C"];
const obj = {
  "user name": "groot",
  userID: 12321,
};
function fun() {
  console.log(`Hello`);
}
let val;
let arr1 = [];
let obj1 = {};
let mySet = new Set();

// Primitive values
mySet.add(100); // Number
mySet.add("Hello"); // String
mySet.add(true); // Boolean
mySet.add(null); // Null
mySet.add(undefined); // Undefined
mySet.add(100n); // BigInt

// Object references
mySet.add([1, 2, 3]); // Array
mySet.add({ name: "Ravi", age: 25 }); // Object

// Function
mySet.add(function greet() {
  console.log("Hello!");
});

console.log(mySet);

console.log(typeof num, typeof arr, typeof obj, typeof fun, typeof set);
console.log(typeof Set); // function

let arr2 = ["A", "A", "B", "C", "B"];
let mySet1 = new Set(arr2);
mySet1.add(true);
mySet1.add("a");
mySet1.add("a");
console.log(mySet1);
console.log(mySet1.has("X"));
mySet1.delete("a");
console.log(mySet1);
// mySet1.clear();
console.log(mySet1);
console.log(mySet1.size);

let obj2 = {
  f_name: "golu",
  l_name: "gupta",
};
let str = "golu";
let str1 = "golugupta";

let mySet2 = new Set(Object.entries(obj2));
console.log(mySet2);
let mySet3 = new Set(str);
console.log(mySet3);
let mySet4 = new Set(str1);
console.log(mySet4);

let myset2 = new Set([1, 2, 3, 4]);
for (let item of myset2.values()) {
  console.log(item);
}

myset2.forEach((value) => {
  console.log(value);
});

for (let item of myset2) {
  console.log(item);
}
let myarr = [1, 2, 3, 4];
for (let item in myset2) {
  console.log(myset2[item]);
}

let set1 = new Set([1, 2, 3, 4]);
let set2 = new Set([2, 3, 4, 5, 6]);

let union = new Set([...set1, ...set2]);
let intersection = [...set1].filter((x) => set2.has(x));
console.log(set1);
console.log(set2);
console.log(union);
console.log(intersection);
