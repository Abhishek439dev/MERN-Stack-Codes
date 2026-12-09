let arr = [1,2,3,4,5,6];

let result = arr.reduce(function sum(previousResult, currentValue){
    return previousResult + currentValue;
})

console.log(result);