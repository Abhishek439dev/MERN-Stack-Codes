//The new keyword is used to create a new instance or object of a class. Each new object created has its own memory location with different values assigned variables.
class Products{
    name;
    price;
    description;

    /*
    default constructor : Each Class should have a constructor to initialize an object or instance. In case you don't define a constructor, the JavaScript engine provides
    this default constructor with an empty object i.e. no value initialized.
    constructor() {}
    */
}
//here we are creating a new object or instance of the class Products and storing it in a memory location with their respective names.
const iphone = new Products();
const macbook = new Products();

//All these values in these objects are undefined because they are not initialized. 
console.log(iphone);  // {name: undefined, price: undefined, description: undefined};
console.log(macbook); // {name: undefined, price: undefined, description: undefined};
