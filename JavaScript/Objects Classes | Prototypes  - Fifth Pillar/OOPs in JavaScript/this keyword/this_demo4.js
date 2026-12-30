/*In this program, I have made the display key's function as arrow function as well so that when the inner macbook object's buy key's function scopes out to look for a normal 
function it could not find a normal function (earlier in the previous example, the display key's function was normal, so the 'this' keyword of buy key's function resolves to the
object which contained display key's function i.e. the Products object.) as a result it will scope further out to reach the global scope and will resolve to the global object.*/

const Products = {
    name: "iphone",
    price: 100000,
    color: "black",

    //this function is arrow as well. 
    display: () => {
        let macbook = {
            name: "Macbook Pro",
            price: 124000,
            color: "grey",
            buy: () => {
                //to resolve 'this' scope manager moves out to look for a normal function but couldn't find one. So, it ultimately resolves to the Global object.
                return this.name+" added to the cart";
            }
        };
        //calling the buy key's function of macbook object using dot(.) operator and returning it by the display key's function.
        return macbook.buy();
    }

};
//calling the display key's function.
console.log(Products.display());

/*
Output:
undefined added to the cart.
*/
