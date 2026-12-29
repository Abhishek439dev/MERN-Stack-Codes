const Products = {
    name: "iphone",
    price: 100000,
    color: "black",

    display: function () {
        let macbook = {
            name: "Macbook Pro",
            price: 124000,
            color: "grey",
            buy: () => {
                return this.name+" added to the cart";
            }
        };
        return macbook.buy();
    }

};

console.log(Products.display());