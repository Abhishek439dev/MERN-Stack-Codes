/*the 'this' keyword refers to the object which contains and executes the function but in case of the arrow functions, they don't have their own 'this'. So a 'this' keyword
within an arrow function is resolved lexically which means the scope manager moves one scope out to look for a normal function (non-arrow) which also carries this arrow
function. 
Once a normam function is found it will start pointing to the object under which this normal function is declared otherwise it will move one more scope out until it reaches the global scope. 
In the global scope, there is a global object, 'this' will point to that object if no normal function is found under the lower scopes. 
This global object is empty in Node and different runtimes have different global objects like a 'window' object in Browser*/

const iphone = {
    name: "iPhone 18 pro",
    price: 125000,
    color: " burgundy",
    //this is a normal function hence, here the 'this' will be resolved by the object which contains this function i.e. the iphone object. hence this.name = iphone.name
    buy (){
        return this.name+" Added to the cart";
    },
    /*this is an arrow function hence, here the 'this' will be resolved by moving one scope out but there's no normal function which carries this arrow function as well. So, the
    scope manager will move one scope out in the global scope which has a global object. This 'this' will point to that object but as there's no variable 'name' declared
    in the global object the value of this.name will be undefined.*/
    remove: () => {
        return this.name+" removed from the cart";
    }
};

console.log(iphone.buy());  //iPhone 18 pro Added to the cart.
console.log(iphone.remove());  //undefined removed from the cart.
