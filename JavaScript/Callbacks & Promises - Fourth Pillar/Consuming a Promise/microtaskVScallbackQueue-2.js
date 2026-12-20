/*In this program, we have a function which is returning a promise but its state changing function [resolve()] is present trapped in a runtime
function setTimeout() which has a timer of 10sec. So, the state of this function will not change from pending until the this timer finishes and
all the global code finishes execution and callstack becomes empty. 
Whent this runtime function will execute and the resolve() function will be called only then the handler functions will move to the microtask queue.*/

/*when this function is called, it returns a promise object with pending state and undefined value as the resolve()  function is not executed which will
execute when the setTimeout() function will execute and the setTimeout() function will execute once its timer ends and no other code is left to execute*/

function PromiseWithAsync(){
    return new Promise(function executor(resolve, reject){
        setTimeout(function exec(){
            console.log("Timer done");
            resolve("Its done bro");
        },10000);
        
    });
}

//calling the function and storing the returned promise object in variable.
const pObject = PromiseWithAsync();

//registering the handler functions in promise object arrays.
pObject.then(
    function resolveHandler1(value){
        console.log("Promise is in resolved state with value", value);
    },
    function rejectionHandler1(value){
        console.log("Promise is in rejected state with value", value);
    }
)

pObject.then(
    function resolveHandler2(value){
        console.log("Promise is in resolved state with value", value);
    },
    function rejectionHandler2(value){
        console.log("Promise is in rejected state with value", value);
    }
)

//some global code
for(let i=4; i>0; i--){
    console.log("We are ending now in "+i);
}

console.log("picture abhi baki hai...")

/*
Output: The global code executes first and then when there's no code left to execute, the event-loop checks the microtask queue but there is no
function in it because the state changing functions (resolve() or reject()) are not called yet. But, it founds the setTimeout function in the callback 
queue (after 10sec), so it has no option and it executes this function prints the statement present in it.
After the console.log("Timer done"); statement, there is a resolve() function call.
Now, the state of promise changes from pending to Fulfilled and value from undefined to "Its done bro" and now the handler functions for the
resolved or fulfilled state moves from the promise-object onFulfillment array to the microtask queue. 
The event-queue checks if the callstack and global code is empty and then moves these functions to the callstack one by one to execute.
Hence, we get the output with runtime function(present in callback queue) executed before the state-changing function(present in the microtask
queue).

We are ending now in 4
We are ending now in 3
We are ending now in 2
We are ending now in 1
picture abhi baki hai...
Timer done
Promise is in resolved state with value Its done bro
Promise is in resolved state with value Its done bro
*/
