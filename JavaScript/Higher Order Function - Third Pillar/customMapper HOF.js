//in this program, we have created our own higher order function to map the array.
const arrNew = [12, 34.6, true, "Hello", 65, null, undefined];  //array to be sorted.

//function which will print the statement for each element with its index.
function print(element, index){
    return `Element at index ${index} is ${element}`;
}

//this is the mapping function, it takes two arguments. i) the array to be mapped ii) the function which will print the statement for each element.
function customMapper(arr, func){
    let result = [];                         //declaring an empty array to store the mapped output.
    for(let i = 0; i<=arr.length; i++){      // for loop to traverse through each element of the array.
        result.push(func(arr[i], i));        //passing each of the array element with its index into the function and then, pusing the output of the function into the result array.
    }
    return result;                           //after traversing through all the elements of the array, return the result array.
}

const value = customMapper(arrNew, print);  //calling the customMapper function and passing its arguments and then storing the returned result array in a variable.
console.log(value);                         //printing the array.

/*
Output:
[
  'Element at index 0 is 12',
  'Element at index 1 is 34.6',
  'Element at index 2 is true',
  'Element at index 3 is Hello',
  'Element at index 4 is 65',
  'Element at index 5 is null',
  'Element at index 6 is undefined',
  'Element at index 7 is undefined'
]
*/
