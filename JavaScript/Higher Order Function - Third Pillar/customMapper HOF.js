const arrNew = [12, 34.6, true, "Hello", 65, null, undefined];

function print(element, index){
    return `Element at index ${index} is ${element}`;
}

function customMapper(arr, func){
    let result = [];
    for(let i = 0; i<=arr.length; i++){
        result.push(func(arr[i], i));
    }
    return result;
}

const value = customMapper(arrNew, print);
console.log(value);