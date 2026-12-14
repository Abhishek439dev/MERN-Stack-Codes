//This is a common interview problem related to sync and async nature of javascipt code. Actually these are two separate problems but I have kept them together as
//it gives us more insights about the execution of async code and about the event-queue, event-loop which handle this code.

console.log("Hello world");     // 1 - This is the first line to execute.

//this function will be sent runtime to complete the timer. Although its a 0ms timer, this function will not execute immediately, it will wait for the global code to finish.
setTimeout(function exec(){
    console.log("Timer done 1");  //6 - sixth line to execute. This will be the first function to enter in the event-queue and will run first when the global and native code finishes.
}, 0);

console.log("End");   //2 - executes at second place.

console.log("----------------");  //3 - third line to execute

console.log("Start");  //4 - fourth line to execute

//now this is a for-loop which is javascript native code so it will execute now but it carries a setTimeout() function which is not native js code. So, at each 
//iteration a timer of 10ms will start in the runtime and will wait until the global and native code finishes execution.
for(let i = 0; i<3; i++){
    //here I have created setTimeout function with an Anonymous function passed to it. 
    setTimeout(() => {
        console.log("Timer done");  // 7,8,9 - as the loop will run three times, it will print the last three lines of output.
    }, 10);
}

console.log("Byeee");  //5 - fifth line to execute and print.

/*
Output:

1. Hello world
2. End
3. ----------------
4. Start
5. Byeee
6. Timer done 1
7. Timer done
8. Timer done
9. Timer done
*/
