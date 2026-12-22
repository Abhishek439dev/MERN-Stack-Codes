console.log("start");

setTimeout(function exec(){
    console.log("timer 1 done");
}, 1000);

const x = Promise.resolve("Done");

x.then(function(value){
    console.log("Promise resolution",value);
},function(value){
    console.log(`Promise rejection ${value}`);
});

setTimeout(function exec(){
    console.log("timer 2 done");
}, 1000);

console.log("End");