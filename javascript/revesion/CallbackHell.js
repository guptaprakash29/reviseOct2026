function result(greater) {
  console.log(greater);
}
function cheker(num1, num2, callback) {
  if (num1 > num2) {
    callback(num1);
  } else {
    callback(num2);
  }
}
cheker(2, 5, result);

//Callback hell
function loadingData(callback) {
  setTimeout(function () {
    console.log("1.Loading Data...");
    callback();
  }, 4000);
}
function collectingData(callback) {
  setTimeout(function () {
    console.log("2.Collecting Data...");
    callback();
  }, 3000);
}
function approvingData(callback) {
  setTimeout(function () {
    console.log("3.Approving Data...");
    callback();
  }, 2000);
}
function approved() {
  setTimeout(function () {
    console.log("4.Approved...");
  }, 2000);
}
loadingData(function () {
  collectingData(function () {
    approvingData(function () {
      approved();
    });
  });
});

// loadingData();
// collectingData();
// approvingData();
// approved();
