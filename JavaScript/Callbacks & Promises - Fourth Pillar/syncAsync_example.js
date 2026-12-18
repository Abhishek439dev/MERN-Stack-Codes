//This program ic created to undestand the sync and async nature of the javascript. Here we have some functions and their execution pattern and sequence is helpful in
//understanding the nature of javascript.

//This function has a for-loop which is native to javascript. Hence, its execution is synchronous which means that its blocking in nature and javascript is going to wait
//until it completes. No next line will execute until the for-loop completes.
function timeTakingFuncByLoop(){
    console.log("Loop started");    // 2 and 5 - This will execute at second and fifth places (as this function is called twice) when this function is called.
    //this will take some time to complete (2-3sec) as it has to do a large number of iterations.
    for(let i = 0; i <= 1000000000; i++){

    }
    console.log("Loop ended");     // 3 and 6 - After the for-loop completion, this line executes at third and sixth places.
}

//This function contains a setTimeout() HOF which is also a time taking code but this code is not native to js. It is provided by Runtime, hence the javascript won't
//wait for this function to execute, it will move to the next line while the timer for this function begans in the runtime. 
function timeTakingRuntimeFunction(){
    console.log("Timer started");  // 4 - This line executes at fourth number when this function is invoked.
    //This function will be sent to the Runtime where the 5000ms timer will start, while the next line code execution begans. After timer completion this function will wait in callback-queue until event-loop finds call-stack empty and no other global code to execute.
    setTimeout(function exec(){
        console.log("Timer ended and I got printed");  //8 -This will printed at last (even when its timer completes before) after the call-stack is empty from global functions and all global code will have been executed.
    }, 5000);
}

console.log("Hello");     // 1 - This will execute first as this is the first executable line present in the globals scope of the code.

//calling the functions.
timeTakingFuncByLoop();  
timeTakingRuntimeFunction();
timeTakingFuncByLoop();

console.log("Byee");     // 7 - this will exeute at seventh number after the execution of all the functions. This is the final line of global code.

/*
Output:

1- Hello
2- Loop started
3- Loop ended
4- Timer started
5- Loop started
6- Loop ended
7- Byee
8- Timer ended and I got printed

[Done] exited with code=0 in 6.663 seconds
*/
