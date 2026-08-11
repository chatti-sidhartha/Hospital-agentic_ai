import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/PatientRegistration.css";
import Navbar from "../components/Navbar";
import { registerPatient } from "../services/api";

const PatientRegistration = () => {
const navigate = useNavigate();

    const [formData, setFormData] = useState({
        patientName: "",
        age: "",
        gender: "",
        phone: "",
        symptoms: "",
        department: "General Medicine"
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            const result = await registerPatient({
                ...formData,
                age: Number(formData.age),
            });
            navigate("/processing", { state: { result } });
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to register patient. Please try again."
            );
            setSubmitting(false);
        }
    };

  return (
    <>
    <Navbar />
    <div className="container">

      <div className="card">

        <h1>Smart Hospital Queue Management</h1>

        <p>Patient Registration</p>

        <form onSubmit={handleSubmit}>

        <input required
            type="text"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            placeholder="Enter Patient Name"
        />

        <input required
            type="number"
            min="1"
            max="120"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter Age"
        />

          <input required
            type="tel"
            name="phone"
            maxLength="10"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter Phone Number"
          />
          
          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
      

          <label>Symptoms</label>
          <textarea required
            name="symptoms"
            value={formData.symptoms}
            onChange={handleChange}
            placeholder="Describe Symptoms"
          />

          <label>Department</label>

          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            >
            <option>General Medicine</option>
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Orthopedics</option>
            <option>Dermatology</option>
            <option>ENT</option>
            <option>Nephrology</option>
          </select>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" disabled={submitting}>
            {submitting ? "Registering..." : "Generate Queue Token"}
          </button>

        </form>

      </div>

    </div>
  </>
  );
};

export default PatientRegistration;