const user = {
  name: "Rahul",
  age: 25,

  address: {
    city: "Delhi",
    state: "Delhi",
    country: "India",
  },
};
console.log(user.name);
// Rahul

console.log(user.address);
// { city: "Delhi", state: "Delhi", country: "India" }

console.log(user.address.city);
// Delhi

console.log(user.address.country);
// India

//If you try to access something that doesn’t exist:
console.log(user.address.pincode); // undefined

user.address.city = "Mumbai";
console.log(user.address.city); // "Mumbai"

user.address.pincode = 110001;
console.log(user.address.pincode); // 110001

user.contact = {
  phone: "9876543210",
  email: "golu@example.com",
};
console.log(user.contact.phone); // "9876543210"

delete user.address.country;
console.log(user.address.country); // undefined

delete user.address;
console.log(user.address); // undefined

const company = {
  name: "Google",

  employee: {
    name: "Rahul",

    department: {
      name: "Engineering",

      manager: {
        name: "Amit",
        experience: 10,
      },
    },
  },
};

const user = {
  name: "Rahul",
  address: {
    city: "Delhi",
  },
  getDetails() {
    return `${this.name} lives in ${this.address.city}`;
  },
};
console.log(user.getDetails());
// Rahul lives in Delhi
