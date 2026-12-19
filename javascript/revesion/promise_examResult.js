const marks = 72;

const examResult = new Promise((resolve, reject) => {
  if (marks >= 35) {
    resolve("You passed!");
  } else {
    reject("You failed!");
  }
});

examResult
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
