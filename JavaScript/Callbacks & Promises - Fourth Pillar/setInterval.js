let x = setInterval(function exec(){
    console.log("hello");
}, 1000);

let y = setInterval(function exec(){
    console.log("world");
}, 500);

console.log(typeof(x));
console.log(typeof(y));

clearInterval(x);