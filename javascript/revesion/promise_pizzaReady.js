const pizzaReady = false;

const pizzaOrder = new Promise((resolve, reject) => {
  if (pizzaReady) {
    resolve("Pizza is delivered!");
  } else {
    reject("Sorry, no pizza today.");
  }
});

pizzaOrder
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log(error);
  });
