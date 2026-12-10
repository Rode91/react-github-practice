const userModel = require('../models/user.model');
const AppError = require('../errors/AppError');

const getAllUsers = async () => {
  return userModel.getAllUsers();
};

const createUser = async (user) => {
  const name = user.name?.trim();
  const email = user.email?.trim().toLowerCase();

  if (!name || !email) {
    throw new AppError(
      'Name and email are required',
      400
    );
  }

  if (!email.includes('@')) {
    throw new AppError(
      'Email is invalid',
      400
    );
  }

  const existingUser = await userModel.findByEmail(email);

  if (existingUser) {
    throw new AppError(
      'Email already exists',
      409
    );
  }

  const id = await userModel.createUser(name, email);

  return {
    id,
    name,
    email,
  };
};

const updateUser = async (id, user) => {
  const name = user.name?.trim();
  const email = user.email?.trim().toLowerCase();

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('Invalid user ID', 400);
  }

  if (!name || !email) {
    throw new AppError(
      'Name and email are required',
      400
    );
  }

  if (!email.includes('@')) {
    throw new AppError(
      'Email is invalid',
      400
    );
  }

  const existingUser = await userModel.findById(id);

  if (!existingUser) {
    throw new AppError(
      'User not found',
      404
    );
  }

  const userWithSameEmail =
    await userModel.findByEmail(email);

  if (
    userWithSameEmail &&
    userWithSameEmail.id !== id
  ) {
    throw new AppError(
      'Email already exists',
      409
    );
  }

  await userModel.updateUser(id, name, email);

  return {
    id,
    name,
    email,
  };
};

const deleteUser = async (id) => {
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('Invalid user ID', 400);
  }

  const existingUser = await userModel.findById(id);

  if (!existingUser) {
    throw new AppError(
      'User not found',
      404
    );
  }

  await userModel.deleteUser(id);
};

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
};