const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    shiftBased: {
      type: Boolean,
      required: true
    },
    timeBased: {
      type: Boolean,
      required: true
    },
    shifts: {
      type: [
        {
          shiftNumber: {
            type: Number,
            required: true
          },
          startTime: {
            type: String,
            required: true
          },
          endTime: {
            type: String,
            required: true
          }
        }
      ],
      validate: {
        validator: function (value) {
          return this.shiftBased ? Array.isArray(value) && value.length > 0 : value === undefined;
        },
        message: 'Shifts are required when shiftBased is true'
      },
      default: undefined
    },
    workingHours: {
      type: Number,
      validate: {
        validator: function (value) {
          return this.timeBased ? typeof value === 'number' : value === undefined;
        },
        message: 'workingHours is required when timeBased is true'
      },
      default: undefined
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Role', roleSchema);
