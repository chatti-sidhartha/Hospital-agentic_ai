// Orchestrates the 5 agents for patient registration and exposes patient
// CRUD / status-transition endpoints. Each agent is a separate module —
// this controller only sequences them, it does not contain their logic.

const Patient = require("../models/Patient");
const registrationAgent = require("../agents/registrationAgent");
const priorityAgent = require("../agents/priorityAgent");
const doctorAgent = require("../agents/doctorAgent");
const queueAgent = require("../agents/queueAgent");
const notificationAgent = require("../agents/notificationAgent");
const AppError = require("../utils/AppError");
const { PATIENT_STATUSES } = require("../utils/constants");

const formatPatient = (patient) => ({
  id: patient._id,
  token: patient.token,
  patientName: patient.patientName,
  age: patient.age,
  gender: patient.gender,
  phone: patient.phone,
  symptoms: patient.symptoms,
  department: patient.department,
  priority: patient.priority,
  priorityReason: patient.priorityReason,
  assignedDoctor: patient.assignedDoctorName,
  assignedDoctorId: patient.assignedDoctor,
  queuePosition: patient.queuePosition,
  estimatedWaitingTime: patient.estimatedWaitingTime,
  status: patient.status,
  createdAt: patient.createdAt,
});

// Applies a status transition and any side effects that go with it
// (releasing doctor workload on completion, recalculating the queue).
const applyStatusChange = async (patient, newStatus) => {
  if (!PATIENT_STATUSES.includes(newStatus)) {
    throw new AppError("Invalid status value", 400);
  }

  const previousStatus = patient.status;
  patient.status = newStatus;

  if (newStatus === "Completed" && previousStatus !== "Completed") {
    await doctorAgent.releaseDoctor(patient.assignedDoctor);
  }

  await patient.save();
  await queueAgent.recalculate();

  return Patient.findById(patient._id);
};

const registerPatient = async (req, res, next) => {
  let createdPatient = null;

  try {
    // 1. Registration Agent
    const patient = await registrationAgent.register(req.body);
    createdPatient = patient;

    // 2. Priority Agent
    const { priority, reason } = await priorityAgent.classify(patient.symptoms);
    patient.priority = priority;
    patient.priorityReason = reason;

    // 3. Doctor Availability Agent
    const doctor = await doctorAgent.assignDoctor(patient.department);
    patient.assignedDoctor = doctor._id;
    patient.assignedDoctorName = doctor.name;

    await patient.save();

    // 4. Queue Manager Agent
    await queueAgent.recalculate();
    const updatedPatient = await Patient.findById(patient._id);

    // 5. Notification Agent
    await notificationAgent.notify(updatedPatient);

    res.status(201).json({ success: true, data: formatPatient(updatedPatient) });
  } catch (error) {
    // Roll back an orphaned patient record if a downstream agent failed
    if (createdPatient && !createdPatient.priority) {
      await Patient.findByIdAndDelete(createdPatient._id).catch(() => {});
    }
    next(error);
  }
};

const getPatients = async (req, res, next) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: patients.map(formatPatient) });
  } catch (error) {
    next(error);
  }
};

const getPatientById = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) throw new AppError("Patient not found", 404);
    res.status(200).json({ success: true, data: formatPatient(patient) });
  } catch (error) {
    next(error);
  }
};

const updatePatientStatus = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) throw new AppError("Patient not found", 404);

    const updated = await applyStatusChange(patient, req.body.status);
    res.status(200).json({ success: true, data: formatPatient(updated) });
  } catch (error) {
    next(error);
  }
};

const startTreatment = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) throw new AppError("Patient not found", 404);

    const updated = await applyStatusChange(patient, "In Progress");
    res.status(200).json({ success: true, data: formatPatient(updated) });
  } catch (error) {
    next(error);
  }
};

const completeTreatment = async (req, res, next) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) throw new AppError("Patient not found", 404);

    const updated = await applyStatusChange(patient, "Completed");
    res.status(200).json({ success: true, data: formatPatient(updated) });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerPatient,
  getPatients,
  getPatientById,
  updatePatientStatus,
  startTreatment,
  completeTreatment,
  formatPatient,
};
