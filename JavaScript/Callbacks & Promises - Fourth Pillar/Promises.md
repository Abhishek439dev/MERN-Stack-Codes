Promises are simply the javascript objects which return immediately once we call them. They act as placeholders to accept the data we are expecting in the future after
sometime for some deferred (something time taking) computations (synchronous or asynchronous).
We can attach a functionality to the promises and expect it to execute once the future task completes.

Promises avoid callback hell because it enhances the code readability.
It also prevents the problem of Inversion of control. 

Promises are javascript native which means that its creation is synchronous or blocking in nature, although it can contain asynchronous code as well.

A JavaScript object can be in any of three mutually exclusive state at a time. state is a key in the promise object. 

i) pending : this is the default and first state of a promise when it is created.
ii) fulfilled : this is the state when the operation is successfully completed.
iii) rejected : this is the state when the operation is not successful.
