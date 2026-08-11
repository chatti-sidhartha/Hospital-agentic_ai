// Notification Agent
// Responsibility: prepare a patient-facing update and store it in MongoDB.
// For this prototype we do not send real SMS/WhatsApp — the message is
// persisted and returned through the API for the frontend to display.

const Notification = require("../models/Notification");

const buildMessage = (patient) => {
  return [
    "Patient registered successfully.",
    `Queue token: ${patient.token}`,
    `Priority: ${patient.priority}`,
    `Assigned doctor: ${patient.assignedDoctorName || "Not assigned"}`,
    `Queue position: ${patient.queuePosition ?? "-"}`,
    `Estimated waiting time: ${patient.estimatedWaitingTime ?? 0} minutes`,
  ].join("\n");
};

const notify = async (patient, type = "registration") => {
  const notification = await Notification.create({
    patient: patient._id,
    message: buildMessage(patient),
    type,
  });

  return notification;
};

module.exports = { notify, buildMessage };
