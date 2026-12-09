let arr = [1,2,3,4,5,12,43,32,34,78,31];

let result = arr.filter(function oddEven(x){
    return (x%2 == 0);
})

console.log(result);