function square(x){
    return x*x;
}

function cube(x){
    return x*x*x;
}

function isOddEven(x){
    if(x%2 == 0){
        return "Even";
    }else{
        return "Odd";
    }
}

const arr = [1, 2, 3, 4, 5];
let squareResult = arr.map(square);
console.log(arr);
console.log(squareResult);

console.log("----------------------");

let cubeResult = arr.map(cube);
console.log(cubeResult);

console.log("----------------------");

let Result = arr.map(isOddEven);
console.log(Result);