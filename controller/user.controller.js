const bcrypt = require('bcrypt');
const User = require('../models/user.model');
const Department = require('../models/department.model');
const Role = require('../models/role.model');

exports.createUser = async (req, res) => {
  try {
    const {
      usercode,
      email,
      phone,
      username,
      password,
      departmentName,
      subDepartments,
      role,            
      timeBased,     
      shiftNumber       
    } = req.body;

    // 1. Validate department and sub-department
    const findDepartment = await Department.findOne({ departmentName });
    if (!findDepartment) {
      return res.status(404).json({ message: "Department does not exist" });
    }

    if (!findDepartment.subDepartments.includes(subDepartments)) {
      return res.status(400).json({ message: "Sub-department does not exist in this department" });
    }

    // 2. Check for duplicate usercode
    const existingUser = await User.findOne({ usercode });
    if (existingUser) {
      return res.status(400).json({ message: 'Usercode already exists' });
    }

    // 3. Validate role
    const existingRole = await Role.findOne({ role });
    if (!existingRole) {
      return res.status(400).json({ message: 'Role does not exist' });
    }

    // 4. Validate role type (shift-based or time-based)
    if (existingRole.shiftBased) {
      if (timeBased) {
        return res.status(400).json({ message: 'This role is shift-based. Time-based not allowed.' });
      }

      if (shiftNumber === undefined || shiftNumber === null) {
        return res.status(400).json({ message: 'Shift number is required for shift-based roles.' });
      }

      const validShift = existingRole.shifts.find(s => s.shiftNumber === shiftNumber);
      if (!validShift) {
        return res.status(400).json({ message: `Invalid shift number for role "${role}".` });
      }

    } else if (existingRole.timeBased) {
      if (!timeBased) {
        return res.status(400).json({ message: 'This role is time-based. Please mark timeBased as true.' });
      }

      if (shiftNumber !== undefined && shiftNumber !== null) {
        return res.status(400).json({ message: 'Shift number should not be provided for time-based roles.' });
      }

    } else {
      return res.status(400).json({ message: 'Role must be either shift-based or time-based.' });
    }

    // 5. Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 6. Create new user
    const newUser = new User({
      usercode,
      email,
      username,
      phone,
      password: hashedPassword,
      department: findDepartment._id,
      subDepartments,
      role: existingRole._id,
      timeBased: !!timeBased,
      shiftNumber: existingRole.shiftBased ? shiftNumber : undefined
    });

    await newUser.save();
    res.status(201).json({ message: 'User created successfully', user: newUser });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error creating user", error: error.message || error.toString() });
  }
};

// GET All Users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message || error.toString() });
  }
};

// GET User by usercode
exports.getUserByCode = async (req, res) => {
  try {
    const { usercode } = req.params;
    const user = await User.findOne({ usercode });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ user });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error: error.message || error.toString() });
  }
};

// DELETE User by usercode
exports.deleteUserByCode = async (req, res) => {
  try {
    const { usercode } = req.params;
    const deletedUser = await User.findOneAndDelete({ usercode });

    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found or already deleted' });
    }

    res.status(200).json({ message: 'User deleted successfully', user: deletedUser });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error: error.message || error.toString() });
  }
};

// PUT - Update user by usercode
exports.updateUserByCode = async (req, res) => {
  try {
    const { usercode } = req.params;
    const { email, phone, username, password } = req.body;

    const updateData = {
      email,
      phone,
      username
    };

    if (password) {
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);
      updateData.password = hashedPassword;
    }

    const updatedUser = await User.findOneAndUpdate(
      { usercode },
      updateData,
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ message: 'User updated successfully', user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Error updating user", error: error.message || error.toString() });
  }
};
