Consuming a Promise means defining what should be done when a Promise object is created.
It includes the use of .then function. In this function, two parameters are defined which are actually functions.
Each of these functions is defined for the fulfilled and rejected state of Promise. 
If the Promise undergoes fulfilled state, then the first function invokes and if it undergoes Rejected state, then the second function invokes.
Each of these functions are implemented to execute some code for their respective states.

In the Promise object besides the PromiseState and PromiseResult, there are two more keys which are 'onFulfillment' and 'onRejection'.
The functions defined for each of the Promise state are passed in these keys of the object and once that state(either fulfilled or rejected) is achieved, these 
functions execute.
The keys 'onFulfillment' and 'onRejection' are internally an array so that they can hold more than one function for execution for a state.
We can add more functions in them using the same .then function.
