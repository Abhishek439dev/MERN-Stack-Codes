//NaN functions

// i) isNaN() -> checks if an argument is NaN or not. It sends the argument to ToNumber abstract function to convert it into number.
let x = NaN;
console.log(isNaN(x));  //true

let y = "234an56";
let p = "Abhishek"
console.log(isNaN(y));  // y is string converts to number by ToNumber results in NaN, which is checked by isNaN resulting in true.
console.log(isNaN(p));  // p is string converts to number by ToNumber results in NaN, which is checked by isNaN resulting in true.

console.log("--------------");

// ii) Number.isNaN() -> this checks if a number is NaN or not. If the argument is a non-number it returns false. No coercion occurs using this.
let z = "345sksnf949";
let q = "Abhishek"
console.log(Number.isNaN(z));  // false: z is string so its not a number that's why it can't be NaN. 
console.log(Number.isNaN(q));  // false: q is string so its not a number that's why it can't be NaN. 

console.log("--------------");

//Positive and Negative numbers or zeros
//i) Math.sign() -> this function checks the sign of the number passed to it. Returns +1 for positive and -1 for negative numbers but for zeros returns +0 or -0.
console.log(Math.sign(2));  // +1
console.log(Math.sign(-14)); // -1
console.log(Math.sign(0));  //+0
console.log(Math.sign(-0)); //-0

console.log("--------------");

//we can't compare -0 and +0 usinf=g equality operators (== or ===) because they return true always.
console.log(0 == 0);  //true
console.log(0 == -0);  //true
console.log(0 === -0); //true

console.log("--------------");

//Object.is(x, y) -> this function can be used to differnetiate negative and positive numbers including zeros.
let a = 0;
let b = -0;
console.log(Object.is(a, b))  //false

console.log(Object.is(3, 3)); //true
