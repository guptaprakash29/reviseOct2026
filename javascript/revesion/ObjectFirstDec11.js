const arr = ["A", "B", "C"];
/*
Automatically/undeclared variables
Using var
using let
using const
*/

var id = Symbol("id");
// console.log(id.description);

let item = "Box";
const obj = {
  [id]: 24321,
  item: "busket",
  count: 20,
  price: 250,
  "discount price": 210,
  color: ["red", "yellow", "blue"],
  instock: true,
  greet: function () {
    console.log(`Hello I'm ${this.item}`);
  },
};
obj.greet();

console.log(obj);
console.log(obj[id]);
console.log(obj.item);
console.log(obj.price);
console.log(obj["discount price"]);
console.log(obj.color);
console.log(obj["color"]);
console.log(obj.instock); // true

obj["manufactured loaction"] = "Delhi";
obj.instock = false;
// obj = { a: "a" };
console.log(obj.instock); // false

delete obj.count;

console.log(obj);

console.log("item" in obj);
console.log("count" in obj);

console.log(obj.hasOwnProperty("count"));
console.log(Object.hasOwn(obj, "color"));

const addTwoValues = {
  f_Value: 25,
  "2nd_value": 25,
  greet: function () {
    console.log(`Addition:`);
  },
  addValue() {
    console.log(`${this.f_Value + this["2nd_value"]}`);
  },
};
addTwoValues.greet();
addTwoValues.addValue();
