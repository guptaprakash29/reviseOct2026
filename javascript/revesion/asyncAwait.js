function getNumberAfter2S() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(2);
      //   reject("error");
    }, 2000);
  });
}
//Using .then and .catch
// getNumberAfter2S()
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((result) => {
//     console.log(result);
//   })
//   .finally(() => {
//     console.log("Promise Closed");
//   });

//Using Async/await

async function showNumber() {
  try {
    let num = await getNumberAfter2S();
    console.log("Got number:", num);
  } catch (err) {
    console.error(err);
  } finally {
    console.log(`Promise Closed`);
  }
}
showNumber();
