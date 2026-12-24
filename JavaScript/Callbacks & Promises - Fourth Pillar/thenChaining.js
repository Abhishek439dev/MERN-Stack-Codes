/*.then function is used to register the state handling functions for a Promise object. This .then function also returns a Promise. The Promise returned by a .then function
also have state and value properties just like a normal Promise object. These properties can be defined with the help of another .then function which changes the state and 
value of a Promise object returned by a .then function. 
This is called as .then chaining. 
For this the first .then function returns a value. 
i) For the resolution of the Promise object of .then function, that state handler function(onfullfill or onRejection) must execute which has the return statement. If a
state handling function like onFulfillment executes but it doesn't have a return statement. It will not resolve the Promise. It will stay in pending state with undefined value.

ii) If the value returned by the state handling function is primitive, it will immediately resolve it but that value is complex like another promise, then it may not resolve
the promise of .then function immediately. 
*/

//this function returns a promise and resolves it by rejecting it.
function ReturnsPromise(){
    return new Promise(function executor(res, rej){
        console.log("Going to reject this.");
        rej("Done");  //calling the rejection function and passing a value. 
    })
}

//calling the function and storing the returned promise in variable x.
let x = ReturnsPromise();

//registering the state handler functions using .then function and then storing the promise returned by the .then function in variable y.
let y = x.then(
    function onFulfillment(value){
        console.log(`Resolution ${value}`);
        //writing a return statement in the onFulfillment handler function of the .then function which will change the state of its own promise to Fulfilled and value to the passed value. 
        return "Hello chained fulfillment function from above."
    },
    function onRejection(value){
        console.log(`Rejection ${value}`);
        //writing a return statement in the onRejection handler function of the .then function which will change the state of its own promise to Rejected and value to the passed value.
        return "Hello chained rejection function from above."
    }
);

//registering the state handler functions for the promise object returned by the above .then function.
y.then(
    function onFulfillment(value){
        console.log(value);
    },
    function onRejection(value){
        console.log(value);
    }
)

/*
Output: The first function is called which returns a promise object. The first console.log statement prints and then the promise is rejected using rejection handler function with
a value "Done". This rejection calls the rejection handler function and prints the onRejection() function console.log statement with the passed value. When the onRejection()
function executes, its return statement also executes which changes the state of the Promise object returned by this .then function to Rejected and the returned value is 
passed to its rejection handler function. 
The state handler functions are defined using another .then for the first .then function's promise object. As the state of the above promise is Rejected, the onRejection
function executes with the returned value from above rejection handler function.

1) Going to reject this.
2) Rejection Done
3) Hello chained rejection function from above.

*/
