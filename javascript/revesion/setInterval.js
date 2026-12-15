//Synchronous- Asynchronous

setTimeout(fun, 3000);
setTimeout(fun, 0);
console.log("one");
setTimeout(() => {
  console.log("Arrow Function");
}, 4000);
console.log("two");
console.log("three");
function fun() {
  console.log("fun");
}

/*
Anonymous function
Immediately Invoked Function Expression
Arrow Function
*/

let timeoutId = setTimeout(() => {
  console.log("after 5Sec.");
}, 5000);
console.log(timeoutId);

console.log("hi");

let id1 = setTimeout(() => {
  console.log("Timer 1");
}, 1000);

let id2 = setTimeout(() => {
  console.log("Timer 2");
}, 2000);

let id3 = setTimeout(() => {
  console.log("Timer 3");
}, 3000);

console.log(id1);
console.log(id2);
console.log(id3);

let a = setTimeout(() => {
  console.log("A");
}, 2000);

let b = setTimeout(() => {
  console.log("B");
}, 2000);

clearTimeout(a);

console.log(a);
console.log(b);
