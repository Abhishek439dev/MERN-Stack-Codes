//Number -> converts to number.
x = "123";
console.log("Before conversion "+typeof(x));  //string
y = Number(x);
console.log("After conversion "+typeof(y));   //number

console.log("---------------------------");

a = true;
console.log("Before conversion "+a+" is "+typeof(a));  //Before conversion true is boolean.
b = Number(a);
console.log("After conversion "+b+" is "+typeof(b));   //After conversion 1 is number

console.log("---------------------------");

console.log(Number(undefined));  //NaN
console.log(Number(null));       //0

//String -> converts to string.
c = 456;
console.log("Before conversion "+typeof(c)); // Before conversion number
d = String(c);
console.log("After conversion "+typeof(d)); // After conversion string

console.log("---------------------------");

e = true;
console.log("Before conversion "+e+" is "+typeof(e));  //Before conversion true is boolean
f = String(e);
console.log("After conversion "+f+" is "+typeof(f));  //After conversion true is string

console.log("---------------------------");

console.log(String(undefined));  //"undefined"
console.log(String(null));       //"null"

//Boolean -> converts to boolean.
g = 1;
console.log("Before conversion "+g+" is "+typeof(g));  //Before conversion 1 is number
h = Boolean(g);
console.log("After conversion "+h+" is "+typeof(h));   //After conversion true is boolean

console.log("---------------------------");

i = "Hello";
console.log("Before conversion "+i+" is "+typeof(i));  //Before conversion Hello is string
j = Boolean(i);
console.log("After conversion "+j+" is "+typeof(j));   //After conversion true is boolean

console.log("---------------------------");

k = "";
console.log("Before conversion "+k+" is "+typeof(k));  //Before conversion  is string
l = Boolean(k);
console.log("After conversion "+l+" is "+typeof(l));   //After conversion false is boolean

console.log("---------------------------");

console.log(Boolean(undefined));   //false
console.log(Boolean(null));        //false

