const mongoose = require("mongoose");
const { DEPARTMENTS, PRIORITIES, PATIENT_STATUSES } = require("../utils/constants");

const patientSchema = new mongoose.Schema(
  {
    patientName: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 1,
      max: 120,
    },
    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"],
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    symptoms: {
      type: String,
      required: true,
      trim: true,
    },
    department: {
      type: String,
      required: true,
      enum: DEPARTMENTS,
    },

    // Assigned by the Registration Agent
    token: {
      type: String,
      required: true,
      unique: true,
    },

    // Assigned by the Priority Agent — left unset until the agent runs, so
    // the enum validator doesn't have to special-case a null default.
    priority: {
      type: String,
      enum: PRIORITIES,
    },
    priorityReason: {
      type: String,
      default: "",
    },

    // Assigned by the Doctor Availability Agent
    assignedDoctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      default: null,
    },
    assignedDoctorName: {
      type: String,
      default: null,
    },

    // Calculated by the Queue Manager Agent
    queuePosition: {
      type: Number,
      default: null,
    },
    estimatedWaitingTime: {
      type: Number,
      default: null,
    },

    status: {
      type: String,
      enum: PATIENT_STATUSES,
      default: "Waiting",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);
