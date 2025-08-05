const Role = require('../models/role.model');

// ✅ Create a role (shift-based or time-based)
async function createRole(req, res) {
  try {
    const { role, shiftBased, timeBased, shifts, workingHours } = req.body;

    if (!role || typeof role !== 'string') {
      return res.status(400).json({ message: 'Role name must be a string' });
    }

    if (typeof shiftBased !== 'boolean' || typeof timeBased !== 'boolean') {
      return res.status(400).json({ message: 'Both shiftBased and timeBased must be boolean values' });
    }

    if (shiftBased && timeBased) {
      return res.status(400).json({ message: 'Only one of shiftBased or timeBased can be true' });
    }

    // Check if role already exists
    const existing = await Role.findOne({ role });
    if (existing) {
      return res.status(400).json({ message: 'Role already exists' });
    }

    const roleData = {
      role,
      shiftBased,
      timeBased
    };

    if (shiftBased) {
      if (!Array.isArray(shifts) || shifts.length === 0) {
        return res.status(400).json({ message: 'Shifts are required for shift-based roles' });
      }

      for (let i = 0; i < shifts.length; i++) {
        const { shiftNumber, startTime, endTime } = shifts[i];
        if (
          typeof shiftNumber !== 'number' ||
          typeof startTime !== 'string' ||
          typeof endTime !== 'string'
        ) {
          return res.status(400).json({
            message: 'Each shift must have shiftNumber, startTime, and endTime as correct types'
          });
        }
      }

      roleData.shifts = shifts;
    } else if (timeBased) {
      if (typeof workingHours !== 'number' || workingHours <= 0) {
        return res.status(400).json({ message: 'Working hours must be a positive number for time-based roles' });
      }
      roleData.workingHours = workingHours;
    }

    const newRole = new Role(roleData);
    await newRole.save();

    res.status(201).json({
      message: 'Role created successfully',
      role: newRole
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Error creating role', error: error.message });
  }
}

// ✅ Get all roles
async function getRoles(req, res) {
  try {
    const roles = await Role.find();
    if (!roles.length) return res.status(404).json({ message: 'No roles found' });

    res.status(200).json(roles);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching roles', error: error.message });
  }
}

// ✅ Update role name
async function updateRole(req, res) {
  try {
    const { oldName, newName } = req.body;

    if (!oldName || !newName) {
      return res.status(400).json({ message: 'Both oldName and newName are required' });
    }

    const role = await Role.findOne({ role: oldName });
    if (!role) return res.status(404).json({ message: 'Role not found' });

    const nameExists = await Role.findOne({ role: newName });
    if (nameExists) {
      return res.status(400).json({ message: 'New role name already exists' });
    }

    role.name = newName.trim();
    await role.save();

    res.status(200).json({ message: 'Role updated successfully', role });
  } catch (error) {
    res.status(500).json({ message: 'Error updating role', error: error.message });
  }
}

// ✅ Delete a role by name
async function deleteRole(req, res) {
  try {
    const { role } = req.body;

    if (!role) return res.status(400).json({ message: 'Role name is required' });

    const deleted = await Role.findOneAndDelete({ role });
    if (!deleted) return res.status(404).json({ message: 'Role not found' });

    res.status(200).json({ message: 'Role deleted successfully', deletedRole: deleted.name });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting role', error: error.message });
  }
}

module.exports = {
  createRole,
  getRoles,
  updateRole,
  deleteRole
};
