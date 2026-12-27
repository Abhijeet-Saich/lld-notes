class Product {
  #id; #name; #price; #quantity;

  constructor(id, name, price, quantity = 0) {
    this.#id = id;
    this.#name = name;
    this.#price = price;
    this.#quantity = quantity;
  }

  get id()       { return this.#id; }
  get name()     { return this.#name; }
  get price()    { return this.#price; }
  get quantity() { return this.#quantity; }

  increaseQuantity(amount) { this.#quantity += amount; }

  decreaseQuantity(amount) {
    if (amount > this.#quantity) throw new Error("Not enough stock");
    this.#quantity -= amount;
  }
}

class IdleState {
  insertMoney(machine, amount) {
    if (amount <= 0) throw new Error("Invalid amount");
    machine.addBalance(amount);
    machine.setState(new HasMoneyState());
  }
  selectProduct(machine, slot) { throw new Error("Insert money first"); }
  dispense(machine)            { throw new Error("Nothing selected"); }
  cancel(machine)              { throw new Error("Nothing to cancel"); }
}

class HasMoneyState {
  insertMoney(machine, amount) {
    if (amount <= 0) throw new Error("Invalid amount");
    machine.addBalance(amount);
  }

  selectProduct(machine, slot) {
    const product = machine.productAt(slot);
    if (!product || product.quantity === 0) throw new Error("Out of stock");
    if (machine.balance < product.price) {
      throw new Error(`Insert ${product.price - machine.balance} more`);
    }
    machine.setSelected(product);
    machine.setState(new DispensingState());
  }

  dispense(machine) { throw new Error("Select a product first"); }

  cancel(machine) {
    const refund = machine.balance; // save it before reset
    machine.reset();
    return refund;
  }
}

class DispensingState {
  insertMoney(machine, amount) { throw new Error("Please wait, dispensing"); }
  selectProduct(machine, slot) { throw new Error("Please wait, dispensing"); }
  cancel(machine)              { throw new Error("Too late to cancel"); }

  dispense(machine) {
    const product = machine.selected; // save both before reset
    const change = machine.balance - product.price;
    product.decreaseQuantity(1);
    machine.reset();
    return { product: product.name, change };
  }
}

class VendingMachine {
  #items = Array.from({ length: 20 }); // 20 rods
  #max = 10;                           // 10 items per rod
  #state = new IdleState();
  #balance = 0;
  #selected = null;

  // for the owner
  addItem(slot, product, quantity) {
    if (!(slot >= 0 && slot < this.#items.length)) throw new Error("No such slot");
    if (!Number.isInteger(quantity) || quantity <= 0) throw new Error("Invalid quantity");

    const current = this.#items[slot] ?? product;
    if (current.id !== product.id) throw new Error("Slot is already occupied");
    if (current.quantity + quantity > this.#max) throw new Error("Not enough space");

    current.increaseQuantity(quantity);
    this.#items[slot] = current;
  }

  // for the customer: pass everything to the current state
  insertMoney(amount) { this.#state.insertMoney(this, amount); }
  selectProduct(slot) { this.#state.selectProduct(this, slot); }
  dispense()          { return this.#state.dispense(this); }
  cancel()            { return this.#state.cancel(this); }

  // helpers for the states
  get balance()        { return this.#balance; }
  get selected()       { return this.#selected; }
  productAt(slot)      { return this.#items[slot]; }
  setState(state)      { this.#state = state; }
  addBalance(amount)   { this.#balance += amount; }
  setSelected(product) { this.#selected = product; }
  reset() {
    this.#balance = 0;
    this.#selected = null;
    this.#state = new IdleState();
  }
}

// ---- test ----
function attempt(label, action) {
  try {
    console.log(label, "->", action() ?? "ok");
  } catch (err) {
    console.log(label, "-> rejected:", err.message);
  }
}

const machine = new VendingMachine();
machine.addItem(0, new Product("A1", "Chips", 30), 1);

attempt("select   ", () => machine.selectProduct(0));
attempt("insert 20", () => machine.insertMoney(20));
attempt("cancel   ", () => machine.cancel());
attempt("insert 50", () => machine.insertMoney(50));
attempt("select   ", () => machine.selectProduct(0));
attempt("insert 10", () => machine.insertMoney(10));
attempt("dispense ", () => machine.dispense());
attempt("insert 50", () => machine.insertMoney(50));
attempt("select   ", () => machine.selectProduct(0));