//This is a usecase example of the reduce function. Here there is an array having objects of differnet times with their prices. This could be a situation in a 
//shopping application, where we have to calculate the total cost of all items in the cart.
let cartItems = [{price: 80000, item: "iPhone"}, {price: 10000, item: "charger"}, {price: 500, item: "backcover"}, {price: 25000, item: "airpods"}];

//This is the function which is passed to the reduce function to calculate total value of cart.
function cartTotal(previousResult, currentValue){           // previousResult = {price: 80000, item: "iPhone"} and currentValue = {price: 10000, item: "charger"}
    let result = previousResult.price + currentValue.price;  //extracting the values of price key from each object in the array and adding them.
    return {price: result};                                 //returning an object with the 'price' as key and the addition result as value.
}

let finalAmount = cartItems.reduce(cartTotal)               //calling the reduce HOF with the function passed to it and storing the returned object in finalAmount.
console.log(finalAmount.price);                             //extracting and printing the price key from the finalAmount object.

//In the funtion we are adding objects so we need to return the result in the form of objects and then to print only the total price, we can extract the value using
//dot(.) notation.
