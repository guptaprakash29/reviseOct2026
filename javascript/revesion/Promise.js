/*
let myPromise = new Promise((resolve, reject) => {
  let success = true; // try changing to false
  if (success) {
    resolve("Task completed!");
  } else {
    reject("Something went wrong!");
  }
}); // consuming a promise
myPromise
  .then((result) => console.log(result)) // runs on resolve
  .catch((error) => console.log(error)) // runs on reject
  .finally(() => console.log("Promise finished!")); // always runs

*/
// new Promise((resolve, reject) => {
//   resolve(2);
// })
//   .then((num) => {
//     console.log(num); // 2
//     return num * 2;
//   })
//   .then((num) => {
//     console.log(num); // 4
//     return num * 3;
//   })
//   .then((num) => {
//     console.log(num); // 12
//   });
// let myPromise = new Promise((resolve, reject) => {
//   resolve(2);
// });
// myPromise
//   .then((num) => {
//     console.log(num); // 2
//     return num * 2;
//   })
//   .then((num) => {
//     console.log(num); // 4
//     return num * 3;
//   })
//   .then((num) => {
//     console.log(num); // 12
//   })
//   .finally(() => {
//     console.log("Promise Finished");
//   });
//Function returning a Promise
function fun(task) {
  return new Promise((resolve, reject) => {
    if (task) {
      resolve("Completed.");
    } else {
      reject("Not Completed.");
    }
  });
} //Handlers for Promise
let onResolve = (res) => {
  console.log(res);
};
let onReject = (err) => {
  console.log(err);
}; //Using the Promise
fun(false).then(onResolve).catch(onReject);
fun(true).then(onResolve).catch(onReject);
