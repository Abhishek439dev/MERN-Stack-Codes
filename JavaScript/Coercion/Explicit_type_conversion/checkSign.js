//This is a function to check the sign of numbers whether positive or negative including positive and negative zeros.
function checkSign (num){
    //the first condition checks if number is less than 0, if so it is a negative number.
    if(num<0){
        return "negative";
        //the second condition checks if the number is -0 using the Object.is(x,y) function, because other operators like == or === gives true for 0 equals to -0.
    }else if(Object.is(num, -0)) {
            return "negative";
    }else{
        //if none of the condition matches, the number is positive.
        return "positve";
    }
}

//calling the function, passing an argument and printing the result.
console.log(checkSign(2));
