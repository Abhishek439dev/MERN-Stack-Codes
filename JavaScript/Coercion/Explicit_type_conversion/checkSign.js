function checkSign (num){
    if(num<0){
        return "negative";
    }else if(Object.is(num, -0)) {
            return "negative";
    }else{
        return "positve";
    }
}

console.log(checkSign(2));