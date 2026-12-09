//the filer is another higher order function, which is used to filter out the elements from an array. 
//It takes a function argument which should return a boolean value, if the returned value is 'true' for an element of the array then that element is allowed in the
//output while if the returned value of the function for an element is 'false' then that element is not allowed in the output.

let arr = [1,2,3,4,5,12,43,32,34,78,31];
//calling filter function with a function argument oddEven. The function oddEven takes each value of array and returns 'true' if a value is even and returns 'false' 
//for odd values. The resulting array is stored in the variable result.
let result = arr.filter(function oddEven(x){
    return (x%2 == 0);
})

//The result array is printed.
console.log(result);

//Output: [ 2, 4, 12, 32, 34, 78 ]
