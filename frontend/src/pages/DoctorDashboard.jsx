import { useEffect, useState } from "react";
import "../styles/DoctorDashboard.css";
import DoctorPatientTable from "../components/DoctorPatientTable";
import {
  getDoctors,
  getDoctorPatients,
  startTreatment,
  completeTreatment,
} from "../services/api";

const DoctorDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [doctor, setDoctor] = useState(null);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
        if (data.length > 0) {
          setSelectedDoctorId(data[0]._id);
        } else {
          setLoading(false);
        }
      } catch (err) {
        setError("Unable to load doctors. Please make sure the backend server is running.");
        setLoading(false);
      }
    };

    loadDoctors();
  }, []);

  const loadDoctorPatients = async (doctorId) => {
    try {
      setLoading(true);
      const data = await getDoctorPatients(doctorId);
      setDoctor(data.doctor);
      setPatients(data.patients);
      setError("");
    } catch (err) {
      setError("Unable to load patients for this doctor.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedDoctorId) {
      loadDoctorPatients(selectedDoctorId);
    }
  }, [selectedDoctorId]);

  const handleAction = async (patient) => {
    try {
      if (patient.status === "Waiting") {
        await startTreatment(patient.id);
      } else {
        await completeTreatment(patient.id);
      }
      loadDoctorPatients(selectedDoctorId);
    } catch (err) {
      setError("Unable to update patient status.");
    }
  };

  const waitingCount = patients.filter((p) => p.status === "Waiting").length;
  const inProgressCount = patients.filter((p) => p.status === "In Progress").length;
  const completedCount = patients.filter((p) => p.status === "Completed").length;

  return (
    <div className="doctor-dashboard">

      <h1>👨‍⚕️ Doctor Dashboard</h1>

      {doctors.length > 0 && (
        <select
          className="doctor-select"
          value={selectedDoctorId}
          onChange={(e) => setSelectedDoctorId(e.target.value)}
        >
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id}>
              {doc.name} — {doc.department}
            </option>
          ))}
        </select>
      )}

      <h3>Welcome, {doctor ? doctor.name : "Doctor"}</h3>

      <div className="doctor-stats">

        <div className="doctor-card">
          <h2>{patients.length}</h2>
          <p>Assigned Patients</p>
        </div>

        <div className="doctor-card">
          <h2>{waitingCount}</h2>
          <p>Waiting</p>
        </div>

        <div className="doctor-card">
          <h2>{inProgressCount}</h2>
          <p>In Progress</p>
        </div>

        <div className="doctor-card">
          <h2>{completedCount}</h2>
          <p>Completed</p>
        </div>

      </div>

      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
      {error && <p style={{ textAlign: "center", color: "#d32f2f" }}>{error}</p>}
      {!loading && !error && (
        <DoctorPatientTable patients={patients} onAction={handleAction} />
      )}

    </div>
  );
};

export default DoctorDashboard;
