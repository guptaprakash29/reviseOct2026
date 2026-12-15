//Constructor Functions

function greet(name) {
  console.log(`Hello ${name}`);
}
greet("Groot");

function User(name, age) {
  this.name = name;
  this.age = age;
}

//Creating objects
let user1 = new User("Alex", 24);
let user2 = new User("Adroit", 26);

console.log(user1.name);
console.log(user1.age);
console.log(user2.name);
console.log(user2.age);

function Person(name, age) {
  this.name = name;
  this.age = age;
  this.showDetails = function () {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  };
}
const p1 = new Person("Ravi", 12);
const p2 = new Person("Lokesh", 25);
p1.showDetails();
p2.showDetails();
