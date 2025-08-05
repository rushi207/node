
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  usercode: { type: String, required: true, unique: true },
  email:    { type: String, required: true },
  phone:    { type: String },
  username: { type: String, required: true },
  password: { type: String, required: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  subDepartments: { type: String, required: true},
  role: {  type: mongoose.Schema.Types.ObjectId,
  ref: 'Role',
  required: true },
  timeBased: {
  type: Boolean
},
shiftNumber: {
  type: Number
}
},{ timestamps : true});

module.exports = mongoose.model('User', userSchema);

