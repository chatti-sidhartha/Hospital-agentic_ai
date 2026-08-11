const DEPARTMENTS = [
  "General Medicine",
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Dermatology",
  "ENT",
  "Nephrology",
];

const PRIORITIES = ["Emergency", "High", "Medium", "Low"];

// Lower rank = seen sooner
const PRIORITY_RANK = {
  Emergency: 0,
  High: 1,
  Medium: 2,
  Low: 3,
};

const PATIENT_STATUSES = ["Waiting", "In Progress", "Completed"];

const DOCTOR_STATUSES = ["Available", "Busy", "Offline"];

// Prototype-only estimate, not a real clinical model
const AVG_TREATMENT_MINUTES = Number(process.env.AVG_TREATMENT_MINUTES) || 10;

module.exports = {
  DEPARTMENTS,
  PRIORITIES,
  PRIORITY_RANK,
  PATIENT_STATUSES,
  DOCTOR_STATUSES,
  AVG_TREATMENT_MINUTES,
};
