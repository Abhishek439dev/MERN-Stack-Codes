//function declaration : when the function statement starts with the first word 'function' is is called a function declaration.

function fun(){
    //some logic
}

//function expression: when the the function statement does not starts with the first word 'function' is is called a function expression.
//Below all statements are function expressions.

let a = function fun(){
    //some logic
}

let b = function (){
    //some logic
}

(function exec(){
    //some logic
})

(function (){
    //some logic
})

let c = () => {
    //some logic
}

