'use strict';

const { randomUUID } = require('crypto');
const userRepository = require('../infrastructure/userRepository');

class ValidationError extends Error {
  constructor(message) { super(message); this.name = 'ValidationError'; }
}

class ConflictError extends Error {
  constructor(message) { super(message); this.name = 'ConflictError'; }
}

class NotFoundError extends Error {
  constructor(message) { super(message); this.name = 'NotFoundError'; }
}

function registerUser({ name, email, birth }) {
  if (!name || !email || !birth) {
    throw new ValidationError('name, email and birth are required');
  }
  if (userRepository.findByEmail(email)) {
    throw new ConflictError('Email already registered');
  }
  const user = { id: randomUUID(), name, email, birth: new Date(birth) };
  return userRepository.save(user);
}

function listUsers() {
  return userRepository.findAll();
}

function getUser(id) {
  const user = userRepository.findById(id);
  if (!user) throw new NotFoundError('User not found');
  return user;
}

function updateUser(id, { name, email, birth }) {
  if (!userRepository.findById(id)) {
    throw new NotFoundError('User not found');
  }
  if (email) {
    const existing = userRepository.findByEmail(email);
    if (existing && existing.id !== id) {
      throw new ConflictError('Email already registered');
    }
  }
  return userRepository.update(id, {
    ...(name  && { name }),
    ...(email && { email }),
    ...(birth && { birth: new Date(birth) }),
  });
}

function deleteUser(id) {
  if (!userRepository.findById(id)) {
    throw new NotFoundError('User not found');
  }
  userRepository.delete(id);
}

module.exports = {
  registerUser, listUsers, getUser, updateUser, deleteUser,
  ValidationError, ConflictError, NotFoundError,
};
