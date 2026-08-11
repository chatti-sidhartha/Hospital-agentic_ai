import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// Patients
export const registerPatient = async (patientData) => {
  const response = await api.post("/patients", patientData);
  return response.data.data;
};

export const getPatients = async () => {
  const response = await api.get("/patients");
  return response.data.data;
};

export const getPatientById = async (id) => {
  const response = await api.get(`/patients/${id}`);
  return response.data.data;
};

export const updatePatientStatus = async (id, status) => {
  const response = await api.patch(`/patients/${id}/status`, { status });
  return response.data.data;
};

export const startTreatment = async (id) => {
  const response = await api.patch(`/patients/${id}/start`);
  return response.data.data;
};

export const completeTreatment = async (id) => {
  const response = await api.patch(`/patients/${id}/complete`);
  return response.data.data;
};

// Queue
export const getQueue = async () => {
  const response = await api.get("/queue");
  return response.data.data;
};

export const getQueueStats = async () => {
  const response = await api.get("/queue/stats");
  return response.data.data;
};

// Doctors
export const getDoctors = async () => {
  const response = await api.get("/doctors");
  return response.data.data;
};

export const getDoctorById = async (id) => {
  const response = await api.get(`/doctors/${id}`);
  return response.data.data;
};

export const getDoctorPatients = async (id) => {
  const response = await api.get(`/doctors/${id}/patients`);
  return response.data.data;
};

export const updateDoctorStatus = async (id, status) => {
  const response = await api.patch(`/doctors/${id}/status`, { status });
  return response.data.data;
};

// Admin
export const getAdminStats = async () => {
  const response = await api.get("/admin/stats");
  return response.data.data;
};

export default api;
