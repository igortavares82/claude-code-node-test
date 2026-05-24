'use strict';

class UserRepository {
  #store = [];

  save(user) {
    this.#store.push(user);
    return user;
  }

  findByEmail(email) {
    return this.#store.find(u => u.email === email);
  }

  findAll() {
    return [...this.#store];
  }

  findById(id) {
    return this.#store.find(u => u.id === id);
  }

  update(id, data) {
    const idx = this.#store.findIndex(u => u.id === id);
    if (idx === -1) return null;
    Object.assign(this.#store[idx], data);
    return this.#store[idx];
  }

  delete(id) {
    const idx = this.#store.findIndex(u => u.id === id);
    if (idx === -1) return false;
    this.#store.splice(idx, 1);
    return true;
  }
}

module.exports = new UserRepository();
