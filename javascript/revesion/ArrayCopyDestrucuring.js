//Array Coppy
{
  let originalArray = [1, 2, 3];
  let copyArray = [...originalArray];
  console.log(originalArray);
  console.log(copyArray);
}

{
  let originalArray = [1, 2, 3];
  let copyArray = [];
  originalArray.forEach((value, index) => {
    copyArray.push(value * 10);
  });
  console.log(originalArray);
  console.log(copyArray);
}

// Array destructuring
{
  const arr = [1, 2, 3];
  let index0 = arr[0];
  let index1 = arr[1];
  let index2 = arr[2];

  console.log(index0);
  console.log(index1);
  console.log(index2);
}

{
  const arr = ["apple", "mango", "grapesh", "papaya"];
  const [first, second, third, forth, fifth = "Onion"] = arr;
  //   const [first, , forth] = arr;
  //   const [first, ...forth] = arr;
  console.log(first);
  console.log(second);
  console.log(third);
  console.log(forth);
  console.log(fifth);
}
