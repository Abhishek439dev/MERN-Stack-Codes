const arr = [1, 23, 34, 12, 43, 99];

function print(element, idx){
    return `Element at index ${idx} is ${element}`;
}

result = arr.map(print);
console.log(result);