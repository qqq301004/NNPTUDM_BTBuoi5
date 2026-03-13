
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Create User
router.post('/', userController.createUser);
// Get All Users (not deleted)
router.get('/', userController.getAllUsers);
// Get User by ID
router.get('/:id', userController.getUserById);
// Update User
router.put('/:id', userController.updateUser);
// Soft Delete User
router.delete('/:id', userController.softDeleteUser);
// Enable User
router.post('/enable', userController.enableUser);
// Disable User
router.post('/disable', userController.disableUser);

module.exports = router;
