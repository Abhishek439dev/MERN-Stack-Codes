function timeTakingFuncByLoop(){
    console.log("Loop started");
    for(let i = 0; i <= 1000000000; i++){

    }
    console.log("Loop ended");
}

function timeTakingRuntimeFunction(){
    console.log("Timer started");
    setTimeout(function exec(){
        console.log("Timer ended and I got printed");
    }, 5000);
}

console.log("Hello");

timeTakingFuncByLoop();
timeTakingRuntimeFunction();
timeTakingFuncByLoop();

console.log("Byee");