//reduce is a HOF which processes a collection of elements (like in an array) one by one into a single output value. It takes a function as argument or callback or lambda
//which has the logic about what should be done with the elements of the array.
let arr = [1,2,3,4,5,6];

//calling function reduce with callback 'sum'. The sum function takes two arguments, the first one takes the first value from array or the result of previous calculation.
//the second one takes the current value from the array. The function returns an addition of these values until all the values of array are added.
let result = arr.reduce(function sum(previousResult, currentValue){
    return previousResult + currentValue;
})

//printing the final result of addition.
console.log(result);
