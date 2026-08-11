const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");

// Registration, Priority, Doctor, Queue and Notification agents — a fixed
// architectural fact about this system, not something read from the DB.
const ACTIVE_AGENTS = 5;

const getStats = async (req, res, next) => {
  try {
    const [totalPatients, emergencyCases, availableDoctors, waitingPatients] = await Promise.all([
      Patient.countDocuments(),
      Patient.countDocuments({ priority: "Emergency" }),
      Doctor.countDocuments({ status: "Available" }),
      Patient.find({ status: "Waiting" }, "estimatedWaitingTime"),
    ]);

    const averageWaitingTime = waitingPatients.length
      ? Math.round(
          waitingPatients.reduce((sum, p) => sum + (p.estimatedWaitingTime || 0), 0) /
            waitingPatients.length
        )
      : 0;

    res.status(200).json({
      success: true,
      data: {
        totalPatients,
        emergencyCases,
        availableDoctors,
        activeAgents: ACTIVE_AGENTS,
        averageWaitingTime,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStats };
