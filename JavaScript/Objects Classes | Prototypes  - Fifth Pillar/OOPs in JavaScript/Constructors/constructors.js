class Products{
    name;
    price;
    description;

//this is the syntax to create a custom constructor. Here, the 'this' keyword is refering to the objects because when a new object is created using 'new' keyword the constructor is initialized.
    constructor(n, p, d){
    // this.name -> refers to the name variable of the object that called the constructor upon its creation using new keyword.
        this.name = n;  //here we are initializing the variables of the objects or instances to the arguments passed to the constructor.
        this.price = p;
        this.description = d;
    }

}
//creating new objecs or instances of the class Products. Passing the values as arguments to initialize the variables of the object.
const iphone = new Products("iphone 18 pro", 100000, "The all new iPhone 18 pro in Burgundy color.");
const macbook = new Products("macbook pro", 224000, "The slimmest lightest and fastest macbook.");

//printing the objects.
console.log(iphone); //{name: "iphone 18 pro", price: 100000, description: "The all new iPhone 18 pro in Burgundy color."};
console.log(macbook); //{name: "macbook pro", price: 224000, description: "The slimmest lightest and fastest macbook."};
