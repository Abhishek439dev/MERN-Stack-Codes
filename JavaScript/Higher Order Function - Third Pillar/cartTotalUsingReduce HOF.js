let cartItems = [{price: 80000, item: "iPhone"}, {price: 10000, item: "charger"}, {price: 500, item: "backcover"}, {price: 25000, item: "airpods"}];

function cartTotal(previousResult, currentValue){
    let result = previousResult.price + currentValue.price;
    return {price: result};
}

let finalAmount = cartItems.reduce(cartTotal)
console.log(finalAmount.price);