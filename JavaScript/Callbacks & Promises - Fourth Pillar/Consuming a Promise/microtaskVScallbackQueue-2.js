function PromiseWithAsync(){
    return new Promise(function executor(resolve, reject){
        setTimeout(function exec(){
            console.log("Timer done");
            resolve("Its done bro");
        },10000);
        
    });
}

const pObject = PromiseWithAsync();

pObject.then(
    function resolveHandler1(value){
        console.log("Promise is in resolved state with value", value);
    },
    function rejectionHandler1(value){
        console.log("Promise is in rejected state with value", value);
    }
)

pObject.then(
    function resolveHandler2(value){
        console.log("Promise is in resolved state with value", value);
    },
    function rejectionHandler2(value){
        console.log("Promise is in rejected state with value", value);
    }
)

for(let i=4; i>0; i--){
    console.log("We are ending now in "+i);
}

console.log("picture abhi baki hai...")
