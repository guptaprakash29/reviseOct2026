const result = new Promise((resolve, reject) => {
  resolve(2);
});

result
  .then((num) => {
    return num * 2;
  })
  .then((num) => {
    return num + 5;
  })
  .then((num) => {
    return num * 3;
  })
  .then((num) => {
    console.log("Final result:", num);
  });
