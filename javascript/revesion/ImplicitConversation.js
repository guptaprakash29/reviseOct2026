//1. Addition (+) Operator converts other Data Types into String (Concatenation)

// String + Number gives String
result = "3" + 2;
console.log(result, typeof result); // "32" string

// String + Boolean gives String
result = "3" + true;
console.log(result, typeof result); // "3true" string

// String + Null gives String
result = "3" + null;
console.log(result, typeof result); // "3null" string

// String + Undefined gives String
result = "3" + undefined;
console.log(result, typeof result); // "3undefined" string

// 2. Subtraction (-) converts String into Number

// String used with - gives Number
result = "3" - 2;
console.log(result, typeof result); // 1 number

// Boolean used with - gives Number
result = "3" - true;
console.log(result, typeof result); // 2 number

// Null used with - gives Number
result = "3" - null;
console.log(result, typeof result); // 3 number

// Undefined used with - gives NaN
result = "3" - undefined;
console.log(result, typeof result); // NaN number

//3. Multiplication (\*) converts String into Number

// String used with * gives Number
result = "3" * 2;
console.log(result, typeof result); // 6 number

// Boolean used with * gives Number
result = "3" * true;
console.log(result, typeof result); // 3 number

// Null used with * gives Number
result = "3" * null;
console.log(result, typeof result); // 0 number

//4. Division (/) converts String into Number**

// String used with / gives Number
result = "10" / 2;
console.log(result, typeof result); // 5 number

// Boolean used with / gives Number
result = "10" / true;
console.log(result, typeof result); // 10 number

//5. Equality (==) performs Implicit Conversion**

// String and Number
result = 5 == "5";
console.log(result); // true

// Number and Boolean
result = 1 == true;
console.log(result); // true

// Null and Undefined
result = null == undefined;
console.log(result); // true

