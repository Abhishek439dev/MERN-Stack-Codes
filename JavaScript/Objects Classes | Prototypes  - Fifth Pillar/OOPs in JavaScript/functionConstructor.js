/*In JavaScript, the classes and constructors syntax came very late. Earlier developers used to perform OOPs using functions. In present time, the class and constructor like
keywords are wrapped over the functions. In old code bases we may not find these modern keywords.*/
//In this example, we are creating a constructor using a function instead of the pre-defined keyword 'constructor'. This is called as constructor-function or function-constructor.

//This function also behaves like a constructor. Although this is a function, it doesn't need to return a value. It is already returning 'this'.
function Products(name, price, desc){
    this.name = name;
    this.price = price;
    this.description = desc;
}

const iPhone = new Products("Apple iPhone 18", 1250000, "The all new iPhone with faster and smarter features.");
console.log(iPhone);                        
/*
Output:
Products {
  name: 'Apple iPhone 18',
  price: 1250000,
  description: 'The all new iPhone with faster and smarter features.'
}
*/
