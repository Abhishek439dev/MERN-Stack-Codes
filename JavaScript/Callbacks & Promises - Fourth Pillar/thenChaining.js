function ReturnsPromise(){
    return new Promise(function executor(res, rej){
        console.log("Going to reject this.");
        rej("Done");
    })
}

let x = ReturnsPromise();
let y = x.then(
    function onFulfillment(value){
        console.log(`Resolution ${value}`);
        return "Hello chained fulfillment function from above."
    },
    function onRejection(value){
        console.log(`Rejection ${value}`);
        return "Hello chained rejection function from above."
    }
);

y.then(
    function onFulfillment(value){
        console.log(value);
    },
    function onRejection(value){
        console.log(value);
    }
)