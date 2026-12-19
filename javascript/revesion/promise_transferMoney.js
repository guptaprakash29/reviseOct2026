let balance = 5000;

function transferMoney(amount) {
  return new Promise((resolve, reject) => {
    if (balance >= amount) {
      balance -= amount;
      resolve("Transaction successful");
    } else {
      reject("Insufficient funds");
    }
  });
}

// Test the function
transferMoney(2000)
  .then((message) => {
    console.log(message);
    console.log("Remaining balance:", balance);
  })
  .catch((error) => {
    console.log(error);
  });
