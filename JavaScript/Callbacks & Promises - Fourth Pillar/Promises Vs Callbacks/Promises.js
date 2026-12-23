//This is also a Dummy downloading function created using Promises instead of callbacks to solve the problem of Inversion of Control.
//This function DownloadByPromise() returns a Promise.
function DownloadByPromise(url){
    return new Promise(function executor(resolve, reject){
        console.log("Started Downloading from", url);
        //setTimeout() to mimic downloading delay.
        setTimeout(function exec(){
            console.log("Downloading completed in 5 sec.");
            let content = "ABCDEF";
            resolve(content); //this state changing function (resolve or reject) calls the handler functions.
        }, 5000);
    })
}

//Calling the function with argument passed and defining the state handler functions.
DownloadByPromise("www.xyz.com")
.then(
    function onFulfillment(value){
        console.log("Downloaded content is",value);
    }
);

/*
Output:
1) Started Downloading from www.xyz.com
(after 5 sec)
2) Downloading completed in 5 sec.
3) Downloaded content is ABCDEF

How Inverison of Control is Solved?
In callbacks we used to call the callback functions from the HOFs which was the problem as any change in how the callback is called can change the output. In the 
Promises, the state changing functions resolve() or reject() calls the handler functions registered by .then function.

Now, if we call the resolve() function multiple times, it won't change the output because only the first call is considered any resolve() or reject() call after the
first call (be it resolve or reject) won't change the state of the promise and will not give us multiple or duplicate outputs.

Suppose, if we don't even call the state handler functions in the HOF, in such case we can easily determine this because the state of the Promise will remain unchanged
and it will be set to 'pending'. It will only change when either resolve or reject is called. 
*/
