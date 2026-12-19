/*
function printnumber() {
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}
printnumber();

function printnumber1(n) {
  if (n <= 10) {
    console.log(n);
    printnumber1(n + 1);
  }
}
printnumber1(1);

function numberconsole(num) {
  console.log(num);
}

function printnumber2(callback) {
  for (let i = 1; i <= 10; i++) {
    callback(i);
  }
}
printnumber2(numberconsole);



new Promise((resolve, reject) => {
  let status = false;
  if (status) {
    resolve("Completed");
  } else {
    reject("Error");
  }
})
  .then((result) => {
    console.log(result);
  })

  .catch((result) => {
    console.log(result);
  })
  .finally(() => {
    console.log("Promise completed");
  });



new Promise((resolve, reject) => {
  resolve(2);
})
  .then((num) => {
    console.log(num);
    return num * 10;
  })
  .then((num) => {
    console.log(num);
  });
*/
function loadingData() {
  return new Promise((resolve) => {
    setTimeout(function () {
      console.log("1.Loading Data...");
      resolve();
    }, 4000);
  });
}
function collectingData() {
  return new Promise((resolve) => {
    setTimeout(function () {
      console.log("2.Collecting Data...");
      resolve();
    }, 3000);
  });
}
function approvingData() {
  return new Promise((resolve) => {
    setTimeout(function () {
      console.log("3.Approving Data...");
      resolve();
    }, 2000);
  });
}
function approved() {
  setTimeout(function () {
    console.log("4.Approved...");
  }, 2000);
}
loadingData()
  .then(() => collectingData())
  .then(() => approvingData())
  .then(() => approved());
// loadingData(function () {
//   collectingData(function () {
//     approvingData(function () {
//       approved();
//     });
//   });
// });
