class Products{
    name;
    price;
    description;

    constructor(n, p, d){
        this.name = n;
        this.price = p;
        this.description = d;
        // return 10; -> primitive value = ignored.
        // return {}; -> non-primitive value = returned.
        // return this; -> similar to return this if no primitive or non-primitive value is returned.
    }

}

const iphone = new Products("iphone 18 pro", 100000, "The all new iPhone 18 pro in Burgundy color.");
const macbook = new Products("macbook pro", 224000, "The slimmest lightest and fastest macbook.");

console.log(iphone);
console.log(macbook);