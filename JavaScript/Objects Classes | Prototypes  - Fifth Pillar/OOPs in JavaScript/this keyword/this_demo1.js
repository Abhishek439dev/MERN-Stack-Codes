//Implicit Binding (Object Methods): When a function is called as a method on an object, this points to the object to the left of the dot.

//this is an object with many key-value pairs and functions.
const iphone = {
    name: "iPhone 18 pro",
    price: 125000,
    color: " burgundy",
    //functions can be created within objects in two ways.
    //i) as values for a key.
    Buy: function buy(){
        return this.name+" added to the cart";   //this.name = here 'this' refers to the object which contains this function. Hence, this.name = iphone.name 
    },
    //ii) without a key.
    remove (){
        return this.name+" removed from the cart";
    }
};

//when calling the function which is bind to a key under an object. Call the key as function 
console.log(iphone.Buy());  //iPhone 18 pro added to the cart.

//call the function directly when it is not bind to a key.
console.log(iphone.remove());  //iPhone 18 pro removed from the cart.
