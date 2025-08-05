const Department = require('../models/department.model');

exports.createDepartment = async (req, res) => {
  try {
    const { departmentName, subDepartments, shift } = req.body;

    let department = await Department.findOne({ departmentName });

    if (department) {
      // If department exists, merge new subDepartments and shifts
      const updatedSubDepartments = Array.from(new Set([...department.subDepartments, ...subDepartments]));
      const updatedShifts = Array.from(new Set([...department.shift, ...shift]));

      department.subDepartments = updatedSubDepartments;
      department.shift = updatedShifts;
      await department.save();

      return res.status(200).json({
        message: 'Department already exists, updated subDepartments and shift',
        department
      });
    }

    // Create new department
    const newDepartment = new Department({
      departmentName,
      subDepartments,
      shift
    });

    await newDepartment.save();

    return res.status(201).json({
      message: 'Department created successfully',
      department: newDepartment
    });

  } catch (error) {
    console.error("Error creating department:", error.message);
    res.status(500).json({ message: "Error creating department", error: error.message });
  }
};
