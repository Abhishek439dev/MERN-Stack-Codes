/*
map() is a higher order function because it takes a function as argument. map() is used with arrays where all the values of the array are one by one passed to the
function argument for evaluation and the result for each argument returns in the array.
*/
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

const arr = [1, 2, 3, 4, 5];         //Array
let squareResult = arr.map(square);  //passing square function with map function.
console.log(arr);
console.log(squareResult);           //result of the operation.

console.log("----------------------");

let cubeResult = arr.map(cube);     //passing cube function with map function.
console.log(cubeResult);            //result of the operation.

console.log("----------------------");

let Result = arr.map(isOddEven);    //passing isOddEven function with map function.
console.log(Result);                //result of the operation.

/*
Output:
[ 1, 2, 3, 4, 5 ]        -> Array
[ 1, 4, 9, 16, 25 ]      => After square function
----------------------
[ 1, 8, 27, 64, 125 ]    => After cube function
----------------------
[ 'Odd', 'Even', 'Odd', 'Even', 'Odd' ]  => After even odd function
*/
