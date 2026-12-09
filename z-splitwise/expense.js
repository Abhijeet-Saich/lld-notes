// expense.js
import User from "./users.js";

export default class Expense {
  #participants;

  constructor({ description, amount, paidBy, participants }) {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("amount must be a positive number");
    }
    if (!(paidBy instanceof User)) {
      throw new Error("paidBy must be a User");
    }
    if (!Array.isArray(participants) || participants.length === 0 ||
        !participants.every(p => p instanceof User)) {
      throw new Error("participants must be a non-empty list of Users");
    }
    this.id = crypto.randomUUID();
    this.description = description;
    this.amount = amount;
    this.paidBy = paidBy;
    this.#participants = [...new Set(participants)];   // copy + drop duplicates
    Object.freeze(this);   // amount and paidBy can't change after the group checks them
  }

  get participants() {
    return [...this.#participants];
  }
}