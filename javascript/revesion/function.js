"use strict";
function fun1() {
  return ["a", "b", "c"];
}
console.log(fun1());

function fun2(num0, num1, num2) {
  let newV = 20;
  return num1 + num2 + num0 + newV;
}
console.log(fun2(12, 10, 10));

function add(a, b) {
  return a + b;
}
console.log(add(2, 3));

function add(a, b, c) {
  return a + b + c;
}
console.log(add(10, 10, 10));

//Assigning a function to a variable
const greet1 = function (name) {
  return "hello " + name;
};
console.log(greet1("Prakash"));

//Passing a function as an argument
function sayHello(userName) {
  return "Hello " + userName;
}

function userGreet(fn, userName) {
  console.log(fn(userName));
}
userGreet(sayHello, "Prakash Gupta");

//Returning a function from another function

function outer() {
  return function inner() {
    console.log("I’m returned!");
  };
}
const myFunc = outer();
myFunc(); // I’m returned! myFunc() executes the returned function.

function outer() {
  return function inner() {
    console.log("I’m returned");
  };
}
outer()(); // I’m returned! Execute outer, then execute the returned function

//Storing functions in arrays/objects

// Functions inside an array
let arr = [
  function () {
    return "Apple";
  },
  function () {
    return "Mango";
  },
];
console.log(arr[0]());
console.log(arr[1]());

// Functions inside an object
let obj = {
  first: function () {
    return "First";
  },

  second: function () {
    return "Second";
  },
};

console.log(obj.first()); // First
console.log(obj.second()); // Second

//  shorthand syntax:
let obj1 = {
  first() {
    return "First";
  },

  second() {
    return "Second";
  },
};

console.log(obj1.first()); // First
console.log(obj1.second()); // Second

//Returning a Function

function outer() {
  return function inner() {
    console.log("Hello!");
  };
}

let res = outer();
res();
outer()();

//Nested Function
function outerFunction() {
  function innerFunction() {
    console.log("I'm inner Function.");
  }
  innerFunction();
}
outerFunction();

//Both can happen together!
function outerBoth() {
  function innerBoth() {
    console.log("Hello JavaScript");
  }

  return innerBoth;
}

const result = outerBoth();

result();

/*Different Type of function:
Anonymous function
Immediately Invoked Function Expression (IIFE)
Arrow function
*/

function greet2(user) {
  return `hello ${user}`;
}
console.log(greet2("Prakash"));

let greet3 = function (user) {
  return `hello ${user}`;
};
console.log(greet3("Prakash"));

setTimeout(function () {
  console.log("after 05 Sec");
}, 5000);

setTimeout(() => {
  console.log("after 6 sec");
}, 6000);

(function () {
  console.log("IIFE");
})();

let arrow = () => {
  console.log("Arow Function");
};
arrow();
