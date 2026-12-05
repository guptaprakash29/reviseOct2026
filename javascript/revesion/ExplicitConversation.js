/*

Number--String
let num = 0;
let str = String(num);

console.log(num, typeof num);
console.log(str, typeof str);


Number--Boolean
let num = 0;
let boolValue = Boolean(num);

console.log(num, typeof num);
console.log(boolValue, typeof boolValue);


String--Number
let str = "1251252.62356723";
let num = parseFloat(str);
let num1 = parseInt(str);
let num2 = Number(str);

console.log(str, typeof str);
console.log(num, typeof num);
console.log(num1, typeof num1);
console.log(num2, typeof num2);

String--Boolean
let str = "";
let boolValue = Boolean(str);

console.log(str, typeof str);
console.log(boolValue, typeof boolValue);

Boolean--Number
let boolValue = true;
let num = Number(boolValue);

console.log(boolValue, typeof boolValue);
console.log(num, typeof num);

Boolean--String
let boolValue = true;
let str = String(boolValue);

console.log(boolValue, typeof boolValue);
console.log(str, typeof str);

Date--Number
let date = new Date();
let num = Number(date);
let num1 = date.getTime();
console.log(date, typeof date);
console.log(num, typeof num);
console.log(num1, typeof num1);

Number--Date
let milliseconds = 1744070400000;
let date = new Date(milliseconds);
console.log(date);
// Output: Tue Apr 08 2025 00:00:00 GMT+0530 (India Standard Time)
*/