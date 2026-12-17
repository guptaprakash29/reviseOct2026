// prints numbers 1 through 10 (Normal Function)
{
  function printNumber() {
    for (let i = 1; i <= 10; i++) {
      console.log(i);
    }
  }
  printNumber();
}

// prints numbers 1 through 10  (Recursion)
function printNumberUsingRecursion(num) {
  if (num <= 10) {
    console.log(num);
    printNumberUsingRecursion(num + 1);
  }
}
printNumberUsingRecursion(1);

// prints numbers 1 through 10 (callback)
function printNumber(callback) {
  for (let index = 1; index <= 10; index++) {
    callback(index); // invoke the callback for each number
  }
} // pass a callback function
printNumber(function (num) {
  console.log(num);
});
debugger;
{
  //callback
  function sayHello(name) {
    console.log("Hello " + name);
  }
  function greetUser(fn, userName) {
    fn(userName);
  }
  greetUser(sayHello, "James");
}
{
  //callback
  function greetUser(fn, userName) {
    fn(userName);
  }
  greetUser(function (name) {
    console.log("Hello " + name);
  }, "James");
}
