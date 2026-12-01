//Number -> converts to number.
x = "123";
console.log("Before conversion "+typeof(x));
y = Number(x);
console.log("After conversion "+typeof(y));

console.log("---------------------------");

a = true;
console.log("Before conversion "+a+" is "+typeof(a));
b = Number(a);
console.log("After conversion "+b+" is "+typeof(b));

console.log("---------------------------");

console.log(Number(undefined));
console.log(Number(null));

//String -> converts to string.
c = 456;
console.log("Before conversion "+typeof(c));
d = String(c);
console.log("After conversion "+typeof(d));

console.log("---------------------------");

e = true;
console.log("Before conversion "+e+" is "+typeof(e));
f = String(e);
console.log("After conversion "+f+" is "+typeof(f));

console.log("---------------------------");

console.log(String(undefined));
console.log(String(null));

//Boolean -> converts to boolean.
g = 1;
console.log("Before conversion "+g+" is "+typeof(g));
h = Boolean(g);
console.log("After conversion "+h+" is "+typeof(h));

console.log("---------------------------");

i = "Hello";
console.log("Before conversion "+i+" is "+typeof(i));
j = Boolean(i);
console.log("After conversion "+j+" is "+typeof(j));

console.log("---------------------------");

k = "";
console.log("Before conversion "+k+" is "+typeof(k));
l = Boolean(k);
console.log("After conversion "+l+" is "+typeof(l));

console.log("---------------------------");

console.log(Boolean(undefined));
console.log(Boolean(null));

