const obj = [
  {
    name: "ravi",
    age: 12,
  },
  {
    name: "lokesh",
    age: 25,
  },
  {
    name: "prakash",
    age: 26,
  },
];
// let [item1, item2] = obj;
// let [item1, { age }] = obj;
// let [item1, { age }, { age: age1 }] = obj;
let [, , { name }] = obj;
console.log(name);

// console.log(item1);
// console.log(age);
// console.log(age1);

// let names = obj.map((val) => {
//   return val.name;
// });
// console.log(names);
// let names = obj.map((val) => val.name);
// console.log(names);

// obj.forEach((val) => {
//   console.log(val.name, val.age);
// });

// for (let i in obj) {
//   console.log(i);
//   console.log(obj[i]);

//   console.log(`${obj[i].name}`);
// }

// for (let i of obj) {
//   console.log(i);

//   console.log(i, i.name, i.age);
// }

// for (let i = 0; i < obj.length; i++) {
//   console.log(obj[i], obj[i].name, obj[i].age);
// }
// let i = 0;
// while (i < obj.length) {
//   console.log(obj[i], obj[i].name, obj[i].age);
//   i++;
// }

// do {
//   console.log(obj[i], obj[i].name, obj[i].age);
//   i++;
// } while (i < obj.length);

// console.log(obj[1]);
// console.log(obj[1].age);

// let sym = Symbol("id");
// const arr = [
//   "Apple",
//   304,
//   true,
//   null,
//   undefined,
//   sym,
//   72346781234678123467812346781234n,
// ];
// for (let i of arr) {
//   console.log(i, typeof i);
// }

// let obj = {
//   "user id": 206781847,
//   userName: "ravi",
//   skills: ["html", "css", "javascript", "java", "git-github"],
//   greet() {
//     console.log(`Hello I'm ${this.userName}`);
//   },
//   address: {
//     State: "Uttarpradesh",
//     country: "India",
//   },
// };

// console.log(obj.address.State);
// obj.greet();
// console.log(obj["user id"]);
// console.log(obj.userName);
