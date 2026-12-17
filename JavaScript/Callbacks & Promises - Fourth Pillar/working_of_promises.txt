let x = new Promise(function executor(resolve, reject){
  //synchronous or asynchronous code
})

When we use the Promise() constructor to create a promise object, it also creates a pair of functions which are 'resolve' and 'reject' which works as the parameters of 
the executor callback function. They can change the 'PromiseState' property of the promise object.

Every promise object takes a callback function also called as executor callback, which has the two parameters and the implementation of this function can have
synchronous code or asynchronous code. If there is a synchronous code (native to JS) like a long for-loop it will block the code execution until it completes.
Once the loop completes, only then it will return the promise object.
If the implementation of the executor function has asynchronous code like a setTimeout() function (runtime function), it will not block the code execution and it
will immediately return the promise object. Although some of the values like PromiseState or PromiseResult may remain set to default until the executor callback
completes and the resolve or reject functions are called.
