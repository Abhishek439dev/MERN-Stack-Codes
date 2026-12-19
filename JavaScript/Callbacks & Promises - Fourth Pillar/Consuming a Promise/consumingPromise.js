function RandomIntGenerator(y){
        return Math.floor(Math.random() * y);
    }

    //this function returns a promise object.
    function PromiseWithAsyncCode(){
        return new Promise(function(resolve, reject){
            //the executor callback function has a asynchronous or non-blocking block of code. 
            setTimeout(function(){
                //generating a random number between 0 to 9 and evaluating it for even or odd and calling the resolve or reject functions.
                let num = RandomIntGenerator(10);
                if(num % 2 == 0){
                    resolve(num);
                }else{
                    reject(num);
                }
            }, 5000);
        })
    }
const p = PromiseWithAsyncCode();

p.then(
    function fulfillHandler(value){
        console.log("Inside Fulfilled handler with value", value);
    },
    function rejectHandler(value){
        console.log("Inside Rejection handler with value", value);
    }
)