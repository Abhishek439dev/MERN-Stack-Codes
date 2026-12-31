function Products(name, price, desc){
    this.name = name;
    this.price = price;
    this.description = desc;
}

const iPhone = new Products("Apple iPhone 18", 1250000, "The all new iPhone with faster and smarter features.");
console.log(iPhone);                        