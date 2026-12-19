const inStock = true;

const flipkartOrder = new Promise((resolve, reject) => {
  console.log("Your order is being processed...");

  setTimeout(() => {
    if (inStock) {
      resolve("Order delivered");
    } else {
      reject("Out of stock");
    }
  }, 3000);
});

flipkartOrder
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.log(error);
  });
