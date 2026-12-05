//Do...While Loop
let i = 1;
do {
  console.log(`2*${i}=${2 * i}`);
  i++;
} while (i <= 10);

//While Loop
const arr = [1, 2, 3, 4, 5];
let j = 0;
while (j < arr.length) {
  console.log(arr[j]);
  j++;
}

//For Loop
const arr1 = ["apple", "Mango", "Banana"];
for (let index = 0; index < arr1.length; index++) {
  console.log(arr1[index]);
}

//for... of Loop
//Array
const arr2 = [10, 20, 30];

for (let value of arr2) {
  console.log(value); // Output: 10, 20, 30
}
//String
const myname = "Golu";

for (let char of myname) {
  console.log(char); //Output: G, o, l, u
}
//Map
const map = new Map([
  ["name", "Golu"],
  ["age", 25],
  ["city", "Delhi"],
]);

for (let [key, value] of map) {
  console.log(key, value);
}
// Output:
// name Golu
// age 25
// city Delhi

//Set
const set = new Set([10, 20, 30, 40, 50]);

for (let value of set) {
  console.log(value); //Output: 10, 20, 30, 40
}

//for... in Loop

const obj = {
  username: "guptaprakash",
  password: "password@1",
};

for (let key in obj) {
  console.log(key, obj[key]);
}
