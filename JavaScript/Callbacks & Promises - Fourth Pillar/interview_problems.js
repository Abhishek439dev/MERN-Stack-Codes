console.log("Hello world");

setTimeout(function exec(){
    console.log("Timer done 1");
}, 0);

console.log("End");

/*
Hello world
End
Timer done
*/
console.log("----------------");

console.log("Start");

for(let i = 0; i<3; i++){
    setTimeout(() => {
        console.log("Timer done");
    }, 10);
}

console.log("End");