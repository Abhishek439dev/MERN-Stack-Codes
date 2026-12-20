/*There are two queues in the memory which help in a JavaScript program execution. These are the callback queue and the microtask queue. The callback queue is responsible
for retaining the runtime functions like setTimeout and the microtask queue is responsible for retaining the functions which are supposed to be executed when the state
of a promise is changed. These functions comes in the microtask queue only when one of the state changing functions like resolve() or reject() is called. 
Both the queues retains the functions until the event-loop fnds the callstack empty and no global code left to execute. */

/*this is a function that returns a promise with resolved state. Here the resolve() function is not trapped inside a synchronous for-loop or an asnchronous runtime
function like setTimeout(), as a result the state of the promise will change to resolve immediately.
As soon as the function resolve() is called the functions registered by the .then function in the promise object array onFulfillment, moves to the microtask queue and
get ready to execute.*/
function PromiseWithoutCode(){
    return new Promise(function executor(resolve, reject){
        resolve("Its done bro");
    });
}

//this ia a runtime function. So a timer of 10 sec will start in the runtime and after that time this function will move to the callback queue.
setTimeout(function exec(){
    console.log("Timer done");
},10000);

//calling the function and storing the returned promise object in a variable.
const pObject = PromiseWithoutCode();

//registering the handler functions for each state of the promise using .then function.
pObject.then(
    function resolveHandler1(value){
        console.log("Promise is in resolved state with value", value);
    },
    function rejectionHandler1(value){
        console.log("Promise is in rejected state with value", value);
    }
)
//registering another set of handler functions.
pObject.then(
    function resolveHandler2(value){
        console.log("Promise is in resolved state with value", value);
    },
    function rejectionHandler2(value){
        console.log("Promise is in rejected state with value", value);
    }
)

//global piece of codes...
for(let i=4; i>0; i--){
    console.log("We are ending now in "+i);
}

console.log("picture abhi baki hai...")

/*
Output: After the global code finishes execution and callstack get empty, the event-loop finds functions ready to execute in both microtask and the
callback queue. Here, it gives priority to the microtask queue and moves it's functions to the callstack one by one to execute.
After the execution of both the microtask queue functions, the function in callback queue executes.
Hence, the output we get is as follows.

We are ending now in 4
We are ending now in 3
We are ending now in 2
We are ending now in 1
picture abhi baki hai...
Promise is in resolved state with value Its done bro
Promise is in resolved state with value Its done bro
Timer done
*/
