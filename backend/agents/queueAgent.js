// Queue Manager Agent
// Responsibility: keep the "Waiting" queue ordered by priority (Emergency >
// High > Medium > Low), preserving arrival order within the same priority,
// and compute each patient's queue position + estimated waiting time.
//
// Prototype waiting-time model: position ahead in queue * AVG_TREATMENT_MINUTES.

const Patient = require("../models/Patient");
const { PRIORITY_RANK, AVG_TREATMENT_MINUTES } = require("../utils/constants");

const recalculate = async () => {
  const waitingPatients = await Patient.find({ status: "Waiting" });

  waitingPatients.sort((a, b) => {
    const rankDiff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    if (rankDiff !== 0) return rankDiff;
    return a.createdAt - b.createdAt;
  });

  await Promise.all(
    waitingPatients.map((patient, index) => {
      patient.queuePosition = index + 1;
      patient.estimatedWaitingTime = index * AVG_TREATMENT_MINUTES;
      return patient.save();
    })
  );

  return waitingPatients;
};

module.exports = { recalculate };
