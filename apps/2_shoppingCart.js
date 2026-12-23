//PRODUCT class
class Product {
    #id;
    #name;
    #price;

    constructor(id, name, price) {
        this.#id = id;
        this.#name = name;
        this.#price = price;
    }

    get id() { return this.#id; }
    get name() { return this.#name; }
    get price() { return this.#price; }
}



//CARTITEM class
class CartItem {
  #quantity = 1
  constructor(product) {
    this.product = product;
  }

  get quantity(){ return this.#quantity }
  increase(){ this.#quantity += 1 }
}



//CART class
class Cart {
    #items = [];
    #maxItems = 5;

    get items() { return this.#items.slice(); }

    addItem(product) {
        const existing = this.#items.find(item => item.product.id === product.id);
        if (existing) {
            existing.increase()
            return;
        }
        if (this.#items.length >= this.#maxItems) {
            throw new Error("Cart is full");
        }
        this.#items.push(new CartItem(product));
    }

    removeItem(product) {
        let prevLen = this.#items.length
        this.#items = this.#items.filter(item => item.product.id !== product.id);
        let finalLen = this.#items.length
        return prevLen !== finalLen
    }

    getTotal() {
        return this.#items.reduce((total, item) => total + item.product.price * item.quantity, 0);
    }
}



//TESTS
const pen = new Product(1, "Pen", 20);
const book = new Product(2, "Book", 150);
const cart = new Cart();

cart.addItem(pen);
console.assert(cart.getTotal() === 20, "Add Pen: expected 20");

cart.addItem(pen);
console.assert(cart.getTotal() === 40, "Add Pen again: expected 40");

cart.addItem(book);
console.assert(cart.getTotal() === 190, "Add Book: expected 190");

cart.removeItem(pen);
console.assert(cart.getTotal() === 151, "Remove Pen completely: expected 150");

console.log("Cart tests finished");





