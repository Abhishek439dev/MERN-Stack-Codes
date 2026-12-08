let arr = [1, 4, 2, 10, 6, 0, 34, 9, 11, 5, 43];
//sort() is a higher order function which when called with an array results in an lexicographically or alphabatically or dictionary order of array.
let result = arr.sort();
console.log(result);     //lexicographically sorted output. [ 0, 1, 10, 11, 2, 34, 4, 43,  5, 6, 9]

//As sort is a HOF we can pass a custom function to it which can sort the array in a definite order.
//Here the function AscendingSort() will sort the array in Ascending order.
let result2 = arr.sort(function AscendingSort(a, b){
    return a - b;   //if a>b the result will be positive and 'a' will be placed after 'b' if a<b, the a-b will result in a negative value so 'a' will be placed before 'b'.
})
console.log(result2);    //Ascending order [0, 1,  2,  4,  5, 6, 9, 10, 11, 34, 4]
