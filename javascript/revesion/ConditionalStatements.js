let age = 20;
let reult = age >= 18 ? "Eligibale" : "Not Eligibale";
console.log(reult);

/*
24Hours 
Good Night hours<5
Good Morning hours<12
Good Afternoon hours<17
Good Evening hours<21

 */

let hours = 18;
if (hours < 18) console.log("Good Day.");
else console.log("Good Night.");

let hours1 = 22;
if (hours1 < 5) {
  console.log("Good Night.");
} else if (hours1 < 12) {
  console.log("Good Morning.");
} else if (hours1 < 17) {
  console.log("Good Afternoon.");
} else if (hours1 < 21) {
  console.log("Good Evening.");
} else {
  console.log("Good Night.");
}

let num = 9;
if (num > 0) {
  if (num % 2 == 0) {
    console.log("Number is Positive Even Number.");
  } else {
    console.log("Number is positive but not Even.");
  }
} else {
  console.log("Number is not positive.");
}

let roman = 3;
switch (roman) {
  case 1:
    console.log("I");
    break;
  case 2:
    console.log("II");
    break;
  case 3:
    console.log("III");
    break;
  default:
    console.log("Not Valid Number");
    break;
}
