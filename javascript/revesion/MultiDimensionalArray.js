let data = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

data.forEach(function (value, index, array) {
  value.forEach(function (value1, index1, array1) {
    console.log(value1);
  });
});
data.forEach((innerArray) => {
  innerArray.forEach((value) => {
    console.log(value);
  });
});
let activities = [
  ["Work", 9],
  ["Eat", 1],
  ["Commute", 2],
  ["Play Game", 1],
  ["Sleep", 7],
];

for (let innerArray of activities) {
  for (let value of innerArray) {
    console.log(value);
  }
}

let arr3 = [
  [1, 2],
  [3, 4, 5],
  [1, 2, 3, "m", "n", null, undefined, true],
];

arr3.forEach((value, index, array) => {
  value.forEach((value1, index1, array1) => {
    console.log(value1);
  });
});
arr3.forEach(function (value, index, array) {
  value.forEach(function (value1, index1, array1) {
    console.log(value1);
  });
});
console.log(data[0][2]);
console.log(arr3[1][1]);

for (let i = 0; i < activities.length; i++) {
  for (let j = 0; j < activities[i].length; j++) {
    console.log(activities[i][j]);
  }
}

let arr = [1, 2, 3, 4, 5];
arr.forEach((val, ind) => {
  console.log(arr[ind]);
});
let arr2 = ["A", "B", "C", "D"];
for (let i of arr2) {
  console.log(i);
}
