function RandomIntGenerator(y){
    return Math.floor(Math.random() * y);
}

function PromiseWithAsyncCode(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            let num = RandomIntGenerator(10);
            if(num % 2 == 0){
                resolve(num);
            }else{
                reject(num);
            }
        }, 5000);
    })
}

let x = PromiseWithAsyncCode();
console.log(x);