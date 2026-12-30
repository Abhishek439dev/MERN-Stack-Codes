//In javascript, the constructors are functions which don't return anything. So, what if we made them return something?
class Products{
//we can initialize an object without these variables being declared first in the class as well because we already known the syntax this.variableName is used to add or modify the key-value pairs in objects.
// this.name = n will resolve to 'name' as key and 'n' as value and they will form an entry in the object.
    name;
    price;
    description;

    constructor(n, p, d){
        this.name = n;
        this.price = p;
        this.description = d;
        // return 10; -> primitive value = ignored. If we return a primitive value from a constructor it will be ignored because, the constructors were made to return non-primitive values like objects.
        // return {}; -> non-primitive value = returned. Non-primitive values are returned and will override the values which it would return without it.
        // return this; -> If we are not returning any other value it is similar for the constructor to return 'this' which returns the whole object it is refering to.
    }

}

const iphone = new Products("iphone 18 pro", 100000, "The all new iPhone 18 pro in Burgundy color.");
const macbook = new Products("macbook pro", 224000, "The slimmest lightest and fastest macbook.");

console.log(iphone);
console.log(macbook);
