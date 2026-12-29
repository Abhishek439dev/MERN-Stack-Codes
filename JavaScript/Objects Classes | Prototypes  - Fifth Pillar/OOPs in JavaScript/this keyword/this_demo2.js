const iphone = {
    name: "iPhone 18 pro",
    price: 125000,
    color: " burgundy",
    buy (){
        return this.name+" Added to the cart";
    },

    remove: () => {
        return this.name+" removed from the cart";
    }
};

console.log(iphone.buy());
console.log(iphone.remove());