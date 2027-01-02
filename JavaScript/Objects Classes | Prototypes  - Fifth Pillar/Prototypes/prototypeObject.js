//In this program, we will learn the syntax to access the different internal components around the javascript class or function. 

//Created a class.
class Products{
    //constructor to initialize the object.
    constructor(name, category){
        this.name = name;
        this.category = category;
    }

}
//creating and initializing the object using 'new' keyword. -> The 'new' keyword creates an object in the memory. this object is not linked to the class. It is linked to the prototype object of the class.
const iPhone = new Products("iPhone 18 Pro", "Smart-Phones");

//accessing and defining another function in the Products.prototype after initializing the object already.
Products.prototype.description = function(){return "This is the all new iPhone by Apple.";}

//printing the object. 
console.log(iPhone);  //Products { name: 'iPhone 18 Pro', category: 'Smart-Phones' }

//calling the description() function. Javascript will first search for this function in the object instance 'iPhone' but its not present there so it will look for it in the prototype object linked to it and it will find it there.
console.log(iPhone.description());   //This is the all new iPhone by Apple.

//checking if both these syntaxes lead to the same destination.
console.log(Products.prototype.constructor == iPhone.constructor);  //true
