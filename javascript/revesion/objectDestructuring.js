const person = {
  name: "Golu",
  address: {
    city: "Delhi",
    zip: 110001,
  },
};

const {
  name,
  address: { city, zip },
} = person;
console.log(name); // "Golu"
console.log(city); // "Delhi"
console.log(zip); // 110001


