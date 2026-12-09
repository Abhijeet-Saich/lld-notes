// user.js
export default class User {
  constructor({ name, email }) {
    if (!name) throw new Error("name is required");
    this.id = crypto.randomUUID();
    this.name = name;
    this.email = email;
  }
}