// Seed script: inserts sample doctors so the frontend has data to show
// immediately. Safe to re-run — it upserts by name instead of duplicating.
//
// Run with: npm run seed

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Doctor = require("./models/Doctor");

const doctors = [
  { name: "Dr. Rajesh Sharma", department: "Cardiology", specialization: "Cardiologist", maxPatients: 5 },
  { name: "Dr. Meena", department: "General Medicine", specialization: "General Physician", maxPatients: 6 },
  { name: "Dr. Kiran", department: "Neurology", specialization: "Neurologist", maxPatients: 4 },
  { name: "Dr. Anjali", department: "Orthopedics", specialization: "Orthopedic Surgeon", maxPatients: 5 },
  { name: "Dr. Arjun", department: "Dermatology", specialization: "Dermatologist", maxPatients: 6 },
  { name: "Dr. Farah Khan", department: "ENT", specialization: "ENT Specialist", maxPatients: 5 },
  { name: "Dr. Suresh Iyer", department: "Nephrology", specialization: "Nephrologist", maxPatients: 4 },
];

const seedDoctors = async () => {
  try {
    await connectDB();

    for (const doctor of doctors) {
      await Doctor.findOneAndUpdate(
        { name: doctor.name },
        { $setOnInsert: doctor },
        { upsert: true, new: true }
      );
    }

    console.log(`Seeded ${doctors.length} doctors.`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

seedDoctors();
