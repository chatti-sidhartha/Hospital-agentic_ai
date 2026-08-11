const Patient = require("../models/Patient");
const { PRIORITY_RANK } = require("../utils/constants");

const STATUS_RANK = { Waiting: 0, "In Progress": 1, Completed: 2 };

const getQueue = async (req, res, next) => {
  try {
    const patients = await Patient.find();

    patients.sort((a, b) => {
      const statusDiff = STATUS_RANK[a.status] - STATUS_RANK[b.status];
      if (statusDiff !== 0) return statusDiff;

      if (a.status === "Waiting") {
        const rankDiff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
        if (rankDiff !== 0) return rankDiff;
      }

      return a.createdAt - b.createdAt;
    });

    const data = patients.map((patient) => ({
      id: patient._id,
      token: patient.token,
      name: patient.patientName,
      priority: patient.priority,
      doctor: patient.assignedDoctorName,
      status: patient.status,
      queuePosition: patient.queuePosition,
      estimatedWaitingTime: patient.estimatedWaitingTime,
    }));

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getQueueStats = async (req, res, next) => {
  try {
    const [totalPatients, waiting, inProgress, completed] = await Promise.all([
      Patient.countDocuments(),
      Patient.countDocuments({ status: "Waiting" }),
      Patient.countDocuments({ status: "In Progress" }),
      Patient.countDocuments({ status: "Completed" }),
    ]);

    res.status(200).json({
      success: true,
      data: { totalPatients, waiting, inProgress, completed },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getQueue, getQueueStats };
