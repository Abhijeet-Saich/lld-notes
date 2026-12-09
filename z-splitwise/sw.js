import User from "./users.js";
import Group from "./group.js";
import Expense from "./expense.js";


// main.js
const abhijeet = new User({ name: "Abhijeet", email: "a@x.com" });
const asha = new User({ name: "Asha", email: "asha@x.com" });
const ravi = new User({ name: "Ravi", email: "ravi@x.com" });

const goa = new Group({ name: "Goa" });
[abhijeet, asha, ravi].forEach(u => goa.addMember(u));

goa.addExpense(new Expense({ description: "Hotel", amount: 9000, paidBy: asha, participants: [abhijeet, asha] }));
goa.addExpense(new Expense({ description: "Dinner", amount: 1500, paidBy: ravi, participants: [abhijeet, asha, ravi] }));

try {
  const stranger = new User({ name: "Stranger" });
  goa.addExpense(new Expense({ description: "Taxi", amount: 600, paidBy: asha, participants: [asha, stranger] }));
} catch (e) {
  console.log(e.message);   // Stranger is not a member of Goa
}