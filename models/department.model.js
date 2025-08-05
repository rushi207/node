const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  departmentName: { type: String, required: true ,unique: true },
  subDepartments: [{ type: String }],
  shift: [{ type: Number, enum: [1, 2, 3] }],
}, { timestamps: true });

module.exports = mongoose.model('Department', departmentSchema);
