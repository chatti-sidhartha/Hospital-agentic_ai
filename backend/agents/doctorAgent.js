// Doctor Availability Agent
// Responsibility: pick the most suitable doctor for a department using a
// simple, explainable, deterministic scoring rule — never random:
//   1. Prefer status "Available" over "Busy"
//   2. Among equal status, prefer the lowest current workload

const Doctor = require("../models/Doctor");
const AppError = require("../utils/AppError");

const STATUS_SCORE = { Available: 0, Busy: 1, Offline: 2 };

const findBestDoctor = async (department) => {
  const doctors = await Doctor.find({ department, status: { $ne: "Offline" } });

  if (doctors.length === 0) {
    throw new AppError(`No doctor available in the ${department} department`, 404);
  }

  doctors.sort((a, b) => {
    const statusDiff = STATUS_SCORE[a.status] - STATUS_SCORE[b.status];
    if (statusDiff !== 0) return statusDiff;
    return a.currentPatientCount - b.currentPatientCount;
  });

  return doctors[0];
};

const assignDoctor = async (department) => {
  const doctor = await findBestDoctor(department);

  doctor.currentPatientCount += 1;
  if (doctor.status === "Available" && doctor.currentPatientCount >= doctor.maxPatients) {
    doctor.status = "Busy";
  }
  await doctor.save();

  return doctor;
};

const releaseDoctor = async (doctorId) => {
  if (!doctorId) return null;

  const doctor = await Doctor.findById(doctorId);
  if (!doctor) return null;

  doctor.currentPatientCount = Math.max(0, doctor.currentPatientCount - 1);
  if (doctor.status === "Busy" && doctor.currentPatientCount < doctor.maxPatients) {
    doctor.status = "Available";
  }
  await doctor.save();

  return doctor;
};

module.exports = { assignDoctor, releaseDoctor, findBestDoctor };
