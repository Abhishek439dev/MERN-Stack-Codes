//dunder proto is named so because of the double underscore it has. This is used to expose the internal prototype link letting us read the functions, properties and hierarchy in it. 
class Products{

    constructor(name, category){
        this.name = name;
        this.category = category;
    }

}

const iPhone = new Products("iPhone 18 Pro", "Smart-Phones");

/*for an object instance created using the 'new' keyword the dunder proto points to className.prototype i.e. the unnamed object of the class or constructor function.
Here, we have added the description() function in the prototype object of class Products using the dunder proto. */
iPhone.__proto__.description = function(){return "This is the all new iPhone by Apple.";}

console.log(iPhone); //Products { name: 'iPhone 18 Pro', category: 'Smart-Phones' } 
console.log(iPhone.description()); //This is the all new iPhone by Apple.

//here we are checking if both the syntaxes lead to the same destination. 
console.log(Products.prototype == iPhone.__proto__); //true   -> Products.prototype and iPhone.__proto__ : both are prototype object of class Products.
console.log(Object.prototype == iPhone.__proto__.__proto__); //true -> Object.prototype and iPhone.__proto__.__proto__ : both leads to prototype of internal function 'Object'.
console.log(Products == iPhone.constructor); //true -> both leads to the class 'Products'.
console.log(Products == Products.prototype.constructor); //true -> both leads to the class 'Products'.
