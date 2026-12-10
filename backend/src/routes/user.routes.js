const express = require('express');

const router = express.Router();
const userController = require('../controllers/user.controller');

const {
  validateCreateUser,
  validateUpdateUser,
  validateUserId,
} = require('../middlewares/user.validator');

router.get('/', userController.getUsers);

router.post(
  '/',
  validateCreateUser,
  userController.createUser
);

router.put(
  '/:id',
  validateUserId,
  validateUpdateUser,
  userController.updateUser
);

router.delete(
  '/:id',
  validateUserId,
  userController.deleteUser
);

module.exports = router;
