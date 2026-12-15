"use strict";
let value = 10;
let arr = [1, 2, 3];
let sym1 = Symbol("id");
const obj = { id: 121, name: "Groot", role: "admin", [sym1]: "symbol1" };
console.log(obj);

const nestedObj = {
  name: "Jamesh",
  address: {
    state: "Uttar Pradesh",
    country: "India",
    "pin code": 201001,
  },
};
let arrayOfObject = [
  { name: "ravi", age: 12 },
  { name: "lokesh", age: 25 },
];

let set = new Set([1, 2, 3, 3, 4]);
let map = new Map([
  ["id", 121],
  ["user name", "Groot"],
  ["role", "admin"],
]);

let sym = Symbol();
let sym2 = Symbol("id");
console.log(sym.description);
console.log(sym1.description);
