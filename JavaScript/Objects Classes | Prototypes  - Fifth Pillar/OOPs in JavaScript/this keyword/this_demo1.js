//Implicit Binding (Object Methods): When a function is called as a method on an object, this points to the object to the left of the dot.

const iphone = {
    name: "iPhone 18 pro",
    price: 125000,
    color: " burgundy",
    Buy: function buy(){
        return this.name+" Added to the cart";
    },

    remove (){
        return this.name+" removed from the cart";
    }
};

console.log(iphone.Buy());
console.log(iphone.remove());