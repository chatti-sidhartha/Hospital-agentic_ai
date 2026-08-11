// Registration Agent
// Responsibility: validate incoming patient data, generate a unique queue
// token, and create the patient record in MongoDB.

const Patient = require("../models/Patient");
const AppError = require("../utils/AppError");
const { DEPARTMENTS } = require("../utils/constants");

const validate = (data) => {
  const { patientName, age, gender, phone, symptoms, department } = data;

  if (!patientName || !String(patientName).trim()) {
    throw new AppError("Patient name is required", 400);
  }

  const numericAge = Number(age);
  if (Number.isNaN(numericAge) || numericAge < 1 || numericAge > 120) {
    throw new AppError("Age must be a number between 1 and 120", 400);
  }

  if (!gender || !["Male", "Female", "Other"].includes(gender)) {
    throw new AppError("Gender must be Male, Female or Other", 400);
  }

  if (!phone || !/^\d{10}$/.test(String(phone).trim())) {
    throw new AppError("Phone number must be exactly 10 digits", 400);
  }

  if (!symptoms || !String(symptoms).trim()) {
    throw new AppError("Symptoms are required", 400);
  }

  if (!department || !DEPARTMENTS.includes(department)) {
    throw new AppError("Invalid department", 400);
  }
};

const generateToken = async () => {
  const patientCount = await Patient.countDocuments();
  let nextNumber = patientCount + 1;
  let token = `A-${String(nextNumber).padStart(3, "0")}`;

  // Guards against gaps left by deleted patients (e.g. a rolled-back registration)
  while (await Patient.exists({ token })) {
    nextNumber += 1;
    token = `A-${String(nextNumber).padStart(3, "0")}`;
  }

  return token;
};

const register = async (data) => {
  validate(data);

  const token = await generateToken();

  const patient = await Patient.create({
    patientName: String(data.patientName).trim(),
    age: Number(data.age),
    gender: data.gender,
    phone: String(data.phone).trim(),
    symptoms: String(data.symptoms).trim(),
    department: data.department,
    token,
    status: "Waiting",
  });

  return patient;
};

module.exports = { register, validate, generateToken };
