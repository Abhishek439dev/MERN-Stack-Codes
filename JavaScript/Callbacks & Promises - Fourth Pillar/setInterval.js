//setInterval() is a HOF which executes a function repeatedly and indefinitely with an interval of specified time period.
let x = setInterval(function exec(){
    console.log("hello");           //this exec function will execute after an interval of 1000ms or 1sec.
}, 1000);

//this is another setInterval function executing another function with an interval of 500ms.
let y = setInterval(function exec(){
    console.log("world");
}, 500);

//we are storing the id of the setInterval function in a variable like x and y above. Here, we are checking the type of these IDs. These IDs can differ depending upon
//the type of runtime. For example: in browsers this id is generally a number while in an IDE it can be an object.
//the output for below typeof() is object as per the VS code IDE.
console.log(typeof(x));   //object
console.log(typeof(y));   //object

//this function stops the automatic execution of the function. 
clearInterval(x);  //we use the IDs to stop the setInterval functions.
