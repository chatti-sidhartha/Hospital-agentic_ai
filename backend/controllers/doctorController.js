const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");
const AppError = require("../utils/AppError");
const { DOCTOR_STATUSES } = require("../utils/constants");

const getDoctors = async (req, res, next) => {
  try {
    const doctors = await Doctor.find().sort({ department: 1, name: 1 });
    res.status(200).json({ success: true, data: doctors });
  } catch (error) {
    next(error);
  }
};

const getDoctorById = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) throw new AppError("Doctor not found", 404);
    res.status(200).json({ success: true, data: doctor });
  } catch (error) {
    next(error);
  }
};

const updateDoctorStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!DOCTOR_STATUSES.includes(status)) {
      throw new AppError("Invalid doctor status", 400);
    }

    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) throw new AppError("Doctor not found", 404);

    doctor.status = status;
    await doctor.save();

    res.status(200).json({ success: true, data: doctor });
  } catch (error) {
    next(error);
  }
};

// Used by the Doctor Dashboard to show a specific doctor's patient list
const getDoctorPatients = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) throw new AppError("Doctor not found", 404);

    const patients = await Patient.find({ assignedDoctor: doctor._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        doctor,
        patients: patients.map((patient) => ({
          id: patient._id,
          token: patient.token,
          name: patient.patientName,
          priority: patient.priority,
          status: patient.status,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDoctors, getDoctorById, updateDoctorStatus, getDoctorPatients };
