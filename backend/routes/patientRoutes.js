const express = require("express");
const router = express.Router();
const {
  registerPatient,
  getPatients,
  getPatientById,
  updatePatientStatus,
  startTreatment,
  completeTreatment,
} = require("../controllers/patientController");

router.post("/", registerPatient);
router.get("/", getPatients);
router.get("/:id", getPatientById);
router.patch("/:id/status", updatePatientStatus);
router.patch("/:id/start", startTreatment);
router.patch("/:id/complete", completeTreatment);

module.exports = router;
