//In this example, I have used a promise. 

//this is a function which generates a random number from 0 to n-1. The Math.floor generates a random decimal number from 0 to less than 1, which is then multiplied
//with the 'n', then the decimal value is round-of to the lower whole number.
function RandomIntGenerator(y){
    return Math.floor(Math.random() * y);
}

//this is another function which returns a promise object. 
function createPromiseWithLoop(){
    return new Promise(function executor(resolve, reject){
        //the executor callback function contains a synchronized or blocking piece of code -> a long for-loop. This for-loop blocks the next line execution until it finishes. 
    for(let i = 0; i <= 10000000000; i++){}
        //calling the random number generator function to generate a number and storing the number into num variable.
    let num = RandomIntGenerator(10); 
        //conditional statements to check if the random number from 1 to 9 is even or odd.
    if(num % 2 == 0){
        resolve(num);  //if its even we are calling the resolve() function. 
    }else{
        reject(num);  //if its odd we are calling the reject() function. 
    }

});
}

//calling the promise returning function and storing its returned promise object in variable x.
let x = createPromiseWithLoop();
//printing the returned promise object.
console.log(x);

/*
Output:
The program execution starts but for the first 10-15 seconds, nothing prints in console because the for-loop is running which is taking time and blocking the other
lines from execution.
(Then after this time passes, a random number is generated and evaluated for even or odd).
IF An EVEN NUMBER GENERATES: THE RESOLVE() FUNCTION INVOKES AND THE OUTPUT IS
Promise {<fulfilled>: 6}
[[Prototype]]: Promise
[[PromiseState]]: "fulfilled"
[[PromiseResult]]:6

IF An ODD NUMBER GENERATES: THE REJECT() FUNCTION INVOKES AND THE OUTPUT IS
Promise {<rejected>: 7}
[[Prototype]]: Promise
[[PromiseState]]: "rejected"
[[PromiseResult]]: 7

Note: The output is in expanded form as per the browser's console. 
*/
