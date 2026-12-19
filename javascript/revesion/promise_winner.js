const bus = new Promise((resolve) => {
  setTimeout(() => {
    resolve("🚌 Bus arrived!");
  }, 5000);
});

const cab = new Promise((resolve) => {
  setTimeout(() => {
    resolve("🚕 Cab arrived!");
  }, 3000);
});

Promise.race([bus, cab])
  .then((winner) => {
    console.log("Winner:", winner);
  })
  .catch((error) => {
    console.log(error);
  });
