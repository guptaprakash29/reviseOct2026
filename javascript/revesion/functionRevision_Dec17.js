function fun() {
  console.log("Hello");
}
fun();

function fun1(username) {
  console.log(username);
}
fun1("Adroit");

function fun2(username) {
  let age = 25;
  console.log(`Hello ${username}. You're ${age} years old.`);
}
fun2("John");

let fun3 = function fun3() {
  console.log(`Assigning to function to a variables.`);
};
fun3();

function sayHello(name) {
  console.log("Hello " + name);
}
function greetUser(fn, userName) {
  fn(userName);
}
greetUser(sayHello, "James");

function outer() {
  return function inner() {
    console.log("I'm returned.");
  };
}
// let result = outer();
// result();
outer()();

let funArr = [
  function () {
    console.log("First");
  },
  function () {
    console.log("Second");
  },
  function () {
    console.log("Third");
  },
  function () {
    console.log("Forth");
  },
];

funArr[0]();
funArr[1]();
funArr[2]();
funArr[3]();

let obj = {
  userName: "Groot",
  greet: function () {
    console.log("I'm from Regular function");
  },
  greet1() {
    console.log("I'm from Method shorthand");
  },
  greet2: () => {
    console.log("I'm arrow function");
  },
};
obj.greet();
obj.greet1();
obj.greet2();

function outer1() {
  console.log("NestedFunction-Outer");

  function inner1() {
    console.log("NestedFunction-Inner");
  }
  inner1();
}
outer1();

function NumberShow() {
  this.num = 20;
}
let num1 = new NumberShow();
console.log(num1.num);

