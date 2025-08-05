const express = require('express');
const router = express.Router();
const { createRole, getRoles, updateRole, deleteRole } = require('../controller/role.controller');

router.post('/', createRole);          // Add new roles
router.get('/', getRoles);              // Get all roles
router.put('/', updateRole);            // Update a role
router.delete('/', deleteRole);         // Delete a role

module.exports = router;
