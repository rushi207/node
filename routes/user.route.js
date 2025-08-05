
const express = require('express');
const router = express.Router();
const userController = require('../controller/user.controller');


router.post('/', userController.createUser);

// GET - All Users
router.get('/', userController.getAllUsers);

// GET - Single User by usercode
router.get('/:usercode', userController.getUserByCode);

// DELETE - User by usercode
router.delete('/:usercode', userController.deleteUserByCode);

// PUT - Update user by usercode
router.put('/:usercode', userController.updateUserByCode);


module.exports = router;

