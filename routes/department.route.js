const express = require('express');
const router = express.Router();
const departmentController = require('../controller/department.controller');

router.post('/department', departmentController.createDepartment);

module.exports = router;