const arr = [1, 23, 34, 12, 43, 99];

//if we pass a function which takes two arguments to the map() function on an array, then the first argument of the function will fetch the element of the array and
//the second argument will fetch the index of the array.
function print(element, idx){
    return `Element at index ${idx} is ${element}`;
}

//passing the print function to map higher order function which is calling on the array arr and storing the output for each element of array into result array.
result = arr.map(print);
console.log(result);   //printing the result array.

/*
Output:
[
  'Element at index 0 is 1',
  'Element at index 1 is 23',
  'Element at index 2 is 34',
  'Element at index 3 is 12',
  'Element at index 4 is 43',
  'Element at index 5 is 99'
]
*/
