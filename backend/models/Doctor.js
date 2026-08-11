const mongoose = require("mongoose");
const { DEPARTMENTS, DOCTOR_STATUSES } = require("../utils/constants");

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    department: {
      type: String,
      required: true,
      enum: DEPARTMENTS,
    },
    specialization: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: DOCTOR_STATUSES,
      default: "Available",
    },
    currentPatientCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    maxPatients: {
      type: Number,
      default: 5,
      min: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
