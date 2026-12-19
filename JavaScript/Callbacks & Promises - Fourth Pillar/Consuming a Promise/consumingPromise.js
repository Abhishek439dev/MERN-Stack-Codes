//Consuming a promise means defining what to do when the promise enters a state(fulfilled or rejected). It involves registering the handler functions in the 
//onFulfilment or onRejection arrays of the promise object using .then function.

//function that generates a random number from n to n-1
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

//calling the function and storing the returned promise-object in the variable p.
const p = PromiseWithAsyncCode();

//using .then function on promise p (we can define multiple .then function for a promise each will register functions for fulfilled and rejected state of promise).
p.then(
    //the first function in the .then function registers for the fulfilled state in the onFulfillment array key of Promise object.
    function fulfillHandler(value){
        console.log("Inside Fulfilled handler with value", value);
    },
    //the second function in the .then function registers for the rejected state in the onRejection array key of Promise object.
    function rejectHandler(value){
        console.log("Inside Rejection handler with value", value);
    }
)
