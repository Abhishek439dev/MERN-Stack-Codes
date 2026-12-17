function RandomIntGenerator(y){
    return Math.floor(Math.random() * y);
}

function createPromiseWithLoop(){
    return new Promise(function executor(resolve, reject){
    for(let i = 0; i <= 10000000000; i++){}

    let num = RandomIntGenerator(10);
    if(num % 2 == 0){
        resolve(num);
    }else{
        reject(num);
    }

});
}

let x = createPromiseWithLoop();
console.log(x);