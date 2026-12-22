//This program demonstrates how to create a promise whose state and value is already defined at the time of its creation without even calling the state changing functions.
//This syntax is a shortcut to create a promise which has its state and value defined from the begining.
console.log("start");

setTimeout(function exec(){
    console.log("timer 1 done");
}, 1000);

//This is the syntax for creating such a promise. Here the promise object is stores in the variable x with its state and value defined.
const x = Promise.resolve("Done");  //This will define the Promise object with its state, value, handler arrays(currently empty) and will call the resolve() function at the same time.

//defining the state handler functions. However the the state of the Promise is already defined to fulfilled.
x.then(function(value){
    console.log("Promise resolution",value);
},function(value){
    console.log(`Promise rejection ${value}`);
});

setTimeout(function exec(){
    console.log("timer 2 done");
}, 1000);

console.log("End");

/*
Output: This program clearly tells us about the priority order of the event-loop which is -> 
Global code and Callstack functions > Microtask queue > Callback or Macrotask queue.
1) start
2) End
3) promise resolution Done
4) timer 1 done
5) timer 2 done
*/
