let a = 121;
let b = "Apple";
let c = true;
let d = null;
let e = undefined;
let f = Symbol("id");
let g = 23467815612456123457812345781234567812345678n;

let x = b;
x = "mango";
console.log(b, typeof b);

console.log(x, typeof x);

console.log(a, typeof a);
console.log(b, typeof b);
console.log(c, typeof c);
console.log(d, typeof d);
console.log(e, typeof e);
console.log(f, typeof f);
console.log(g, typeof g);

let obj = { a: 1 };
let y = obj;
// JavaScript mein object ko variable mein assign karne par object ki copy nahi banti, reference copy hota hai. Lekin y = {} karne par y ko naye object ka reference mil jata hai.
y = { a: "man" };
y.a = "man";

console.log(obj, typeof obj);
console.log(y, typeof y);

const user1 = {
  name: "Rahul",
  address: {
    city: "Delhi",
  },
};

const user2 = structuredClone(user1);

user2.address.city = "Mumbai";

console.log(user1.address.city);
// Delhi

console.log(user2.address.city);
// Mumbai
