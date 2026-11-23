let arr = [1, 2, 3, 4, 5];
let arr1 = [1, 2, "apple", "mango", true, ["a", "b", "c"]];
console.log(arr);
console.log(arr[0]);
console.log(arr[2]);
console.log(arr[4]);
console.log(arr1);
console.log(arr1[5]);
let i = 0;
while (i < arr1.length) {
  console.log(arr1[i]);
  i++;
}

for (let i = 1; i <= 5; i++) {
  if (i === 3) continue; // skip number 3
  console.log(i);
}