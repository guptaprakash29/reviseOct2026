/*
let Var;
Var = "golu";
console.log(Var);

let arr = [];
arr[0] = "A";
arr[1] = "B";
arr[2] = "C";
console.log(arr);

const obj = {};
obj[1] = "one";
obj[2] = "two";
obj["user name"] = "dranny";
console.log(obj);

let set = new Set([]);
set.add(1);
set.add("one");
console.log(set);

let map = new Map([]);
map.set(1, "one");
map.set("user name", "dranny");
console.log(map);

let myMap = new Map([
  [1, "one"],
  ["first name", "adread"],
  ["skills", ["html", "css", "javascript"]],
  ["is married", false],
]);
console.log(myMap);

const map1 = new Map();

map1.set(1, "one"); // Number as key
map1.set("1", "string one"); // String as key

let obj1 = { x: 1 };
map1.set(obj1, "object"); // Object as key

let fn = function () {};
map1.set(fn, "fn"); // Function as key

// Access values using keys directly
console.log(map1.get(1)); // one
console.log(map1.get("1")); // string one
console.log(map1.get(obj)); // object
console.log(map1.get(fn)); // fn)); // object

*/

// let mySet2 = new Set();
// mySet2.add("1");
// mySet2.add(123);
// mySet2.add(true);
// mySet2.delete(123);

// console.log(mySet2.has(123));
// console.log(mySet2.size);

// mySet2.clear();
// console.log(mySet2);

let myMap2 = new Map([]);
myMap2.set("first name", "groot");
myMap2.set("id", 206781847);
// console.log(myMap2);
// console.log(myMap2.get("first name"));
// console.log(myMap2.get("id"));
// console.log(myMap2.has("id"));
// console.log(myMap2.delete("id"));
// console.log(myMap2.size);
// myMap2.clear();
// console.log(myMap2);

// for (let [keys, values] of myMap2) {
//   console.log(keys, values);
// }
myMap2.entries().forEach((values) => {
  console.log(values[0]);
});
