//function declaration : when the function statement starts with the first word 'function' is is called a function declaration.

function fun(){
    //some logic
}

//function expression: when the the function statement does not starts with the first word 'function'. Below all statements are function expressions.

// i) named function expressions: these type of functions have a name. In the below type we are declaring a function expression and storing this function expression
// in a variable 'a'. The function fun() is not accessible by calling fun(), it can be called by the variable which is storing it i.e. a()
let a = function fun(){
    //some logic
}

//ii) Anonymous function expressions: these function expressions dont have a name. 
let b = function (){
    //some logic
}

//iii) This is also a way to create function expressions. This one has a name 'exec'. We can pass these functions as callbacks to higher order functions.
(function exec(){
    //some logic
}) 

//iv) Anonymous way to create the above function expression. 
(function (){
    //some logic
}) 

//v) IIFE : Immediately Invoked Function Expressions. If want to create these function expreessions instead of passing them as callbacks we have to call them immediately
//after declaration. Such function expressions are called IIFE. These are same as above but here we are calling them immediately.
/*
Benefits of IIFE:
i) We can have a duplicate function with the same name using an IIFE. 

*/
(function exec(){
    //some logic
}) ();

//vi) Anonymous way to create the above function expression. 
(function (){
    //some logic
}) ();

//vii) Arrow function or fat arrow function: This is also a type of function expression used with objects.
let c = () => {
    //some logic
}



/*Note: Named functions with meaningful names should be prioritize over anonymous functions because of,
i) Readability: It improves code readability and makes it easy to understand and debug or maintain.
ii) Recursions: In case of recursions, we have to call a function with a different value again and again until the base case is reached. So, for this we need to 
call the function multiple times and for that the function should have a name, hence anonymous functions could not be used in recursion.
iii) console.trace : this is a built-in function used to print the call stack trace of all the functions being called. The named functions are properly mentioned 
while the anonymous ones being not having a name are hard to trace and understand their functioning.
*/
