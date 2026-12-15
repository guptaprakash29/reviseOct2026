// function sayHello(name) {
//   return "Hello, " + name;
// }
// function greetUser(fn, userName) {
//   console.log(fn(userName));
// }
// greetUser(sayHello, "Bob"); // Hello, Bob

// //addTwoNumberCallback (Function with Callback)

// function addTwoNumberCallback(num1, num2, CallBack) {
//   let result = num1 + num2; //Callback function to handle the result, pass all values to callback
//   CallBack(num1, num2, result);
// }
// function displayResult(num1, num2, result) {
//   console.log(`${num1} + ${num2} = ${result}`);
// } // Call the addTwoNumberCallback function with two numbers and a callback
// addTwoNumberCallback(5, 5, displayResult); //callback
debugger;
function printNumber(callback) {
  for (let index = 1; index <= 10; index++) {
    callback(index); // invoke the callback for each number
  }
} // pass a callback function
printNumber(function (num) {
  console.log(num);
}); // Using arrow function (shorter way):
// printNumber(num => console.log(num));
