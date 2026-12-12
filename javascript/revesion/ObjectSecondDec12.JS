/*Objects are collection of Key-Values pairs.

dataType objectName={
    key1: value1,
    key2: value2,
    key3: value3,
   //...more key-value pairs
}

*/
let id = Symbol("id");
const user = {
  [id]: 206781847,
  salary: 24223,
  "user name": "Prakash",
  skills: ["HTML", "CSS", "JavScript", "ReactJS", "JAVA"],
  welcome: function () {
    console.log(`HELLO!`);
  },
  userName() {
    console.log(`${this["user name"]}`);
  },
};

// convert a normal JavaScript object into a Map:
const userMap = new Map(Object.entries(user));
console.log(user);
console.log(userMap);
console.log(userMap.get("salary"));
console.log(userMap.has("salary"));
console.log(userMap.size);

/*
const userKey = Object.keys(user);
console.log(userKey);
// Using for loop, while loop, do-while loop
let i = 0;
do {
  console.log(`${userKey[i]} ${user[userKey[i]]}`);
  i++;
} while (i < userKey.length);

// Using for...in with Objects
for (let i in user) {
  console.log(`${user[i]}`);
}

// Using for...of with Objects
for (let [key, value] of Object.entries(user)) {
  console.log(`${key}`);
}

//Using forEach with Objects using Object.entries() :
Object.entries(user).forEach(([key, values]) => {
  console.log(`${key}`);
});

const user1 = { id: 1, name: "Alice", age: 25 };

Object.entries(user1).forEach(([key, value]) => {
  console.log(`${key}`);
});

console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));
console.log(Object.getOwnPropertyNames(user));
console.log(Object.getOwnPropertySymbols(user));
console.log(Reflect.ownKeys(user));

user["date Of Joining"] = "24-01-2022";
console.log(user["date Of Joining"]);

user.salary = 1800000;
console.log(user.salary);

delete user.skills;
console.log(user);

console.log("skills" in user);
console.log("user name" in user);
console.log(user.hasOwnProperty("user name"));
console.log(Object.hasOwn(user, "user name"));

console.log(user);
console.log(user[id]);
console.log(user.salary);
console.log(user["user name"]);
user.greet();
user.userName();
console.log(user["skills"]);

*/
