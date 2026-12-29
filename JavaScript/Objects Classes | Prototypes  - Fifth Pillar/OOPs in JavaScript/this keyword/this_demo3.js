//In this program, I have demonstrated how the 'this' keyword resolves itself lexically when it is present in an arrow function.
const Products = {
    name: "iphone",
    price: 100000,
    color: "black",

    display: function () {
        let macbook = {
            name: "Macbook Pro",
            price: 124000,
            color: "grey",
            /*this is the arrow function present inside the macbook object. the 'this' keyword inside this function will not be resolved by the macbook object because of arrow function.
            It would resolve to this macbook object if it was a normal function. So, the scope manager will move one scope out to find a normal function and It will find the function() 
            with display key under Products object. The 'this' will start pointing to the object which contains this normal function i.e. the Products object.*/
            buy: () => {
                return this.name+" added to the cart";  //this.name will resolve to Products.name = iphone
            }
        };
        return macbook.buy();  //calling the arrow function using its key 'buy' under the macbook object and returning it.
    }

};

/*calling the display function of Products object. When it is called, the object macbook is created along with the buy key and its arrow function. In the last line of display
function we returned the arrow function of macbook object. */
console.log(Products.display());  

/*Output
iphone added to the cart
*/
