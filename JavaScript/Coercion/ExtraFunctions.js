//NaN functions

let x = NaN;
console.log(isNaN(x));

let y = "234an56";
let p = "Abhishek"
console.log(isNaN(y));
console.log(isNaN(p));

console.log("--------------");

let z = "345sksnf949";
let q = "Abhishek"
console.log(Number.isNaN(z));
console.log(Number.isNaN(q));

console.log("--------------");
//Positive and Negative numbers or zeros

console.log(Math.sign(2));
console.log(Math.sign(-14));
console.log(Math.sign(0));
console.log(Math.sign(-0));

console.log("--------------");

console.log(0 == 0);
console.log(0 == -0);
console.log(0 === -0);

console.log("--------------");

let a = 0;
let b = -0;
console.log(Object.is(a, b))



