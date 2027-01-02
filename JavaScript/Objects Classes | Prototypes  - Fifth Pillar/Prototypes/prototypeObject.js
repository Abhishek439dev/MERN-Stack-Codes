class Products{

    constructor(name, category){
        this.name = name;
        this.category = category;
    }

}

const iPhone = new Products("iPhone 18 Pro", "Smart-Phones");

Products.prototype.description = function(){return "This is the all new iPhone by Apple.";}

console.log(iPhone);
console.log(iPhone.description());

console.log(Products.prototype.constructor == iPhone.constructor);