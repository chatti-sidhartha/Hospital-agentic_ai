const express = require("express");
const router = express.Router();
const {
  getDoctors,
  getDoctorById,
  updateDoctorStatus,
  getDoctorPatients,
} = require("../controllers/doctorController");

router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.get("/:id/patients", getDoctorPatients);
router.patch("/:id/status", updateDoctorStatus);

module.exports = router;
