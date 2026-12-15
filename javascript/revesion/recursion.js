//Function
function greet(username) {
  console.log(`Hello ${username} `);
}
greet("Groot");

//Nested Function
function outerFunction() {
  console.log(`Hello. I'm outerFunction`);
  function innerFunction() {
    console.log(`Hello. I'm innerFunction`);
  }
  innerFunction();
}
outerFunction();

//Constructor Function
function Greet(name, age) {
  this.name = name;
  this.age = age;
  console.log("Hello " + this.name + ". You're " + this.age + " Years old.");
}
let greet1 = new Greet("Groot", 25);
let greet2 = new Greet("Teat", 30);

//Loops
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// debugger;

//Recursion
function printNumber(n) {
  if (n > 0) {
    console.log(`${n}`);
    printNumber(n - 1);
  }
}
printNumber(10);
