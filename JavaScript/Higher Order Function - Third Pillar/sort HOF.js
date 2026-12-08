let arr = [1, 4, 2, 10, 6, 0, 34, 9, 11, 5, 43];

let result = arr.sort();
console.log(result);     //lexicographically sorted output.


let result2 = arr.sort(function AscendingSort(a, b){
    return a - b;
})
console.log(result2);