//In this program, we have created a Promise whose executor function contains an Asynchronous code like setTimeout(). 

//this functin generates a random number from 0 to n-1.
function RandomIntGenerator(y){
    return Math.floor(Math.random() * y);
}

//this function returns a promise object.
function PromiseWithAsyncCode(){
    return new Promise(function(resolve, reject){
        //the executor callback function has a asynchronous or non-blocking block of code. 
        setTimeout(function(){
            //generating a random number between 0 to 9 and evaluating it for even or odd and calling the resolve or reject functions.
            let num = RandomIntGenerator(10);
            if(num % 2 == 0){
                resolve(num);
            }else{
                reject(num);
            }
        }, 5000);
    })
}

//calling the promise object returning function and storing it into x.
let x = PromiseWithAsyncCode();
//printing the promise object.
console.log(x);

/*
Output: The promise object will be immediately returned because it the asynchronous code doesn't block its creation. The asynchronous code wait in runtime for the 
specified time and then executes but it doesn't block the other lines of code from executing. 
Now in this case as the promise object is returned immediately before the resolve or reject functions being called, the promise object has its keys set to the
default values like pending for state and undefined for result.

Promise {<pending>: undefined}
[[Prototype]]: Promise
[[PromiseState]]: "pending"
[[PromiseResult]]: undefined

After the specified time passes in the runtime, the callback function under setTimeout() executes and now if we again print the promise object stored in variable x, 
we will get the promise object with its values other than the default values depending upon the number generated and function called.
*/
