import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/Processing.css";
import AgentStatusCard from "../components/AgentStatusCard";

// The backend has already finished the real work by the time this page
// loads (see PatientRegistration.jsx) — this is just a short visual replay
// of the 5 agents for the user, not a simulated wait.
const STEP_DELAY = 500;

const Processing = () => {
  const [statuses, setStatuses] = useState([
    "processing",
    "waiting",
    "waiting",
    "waiting",
    "waiting",
  ]);

  const navigate = useNavigate();
  const location = useLocation();
  const result = location.state?.result;

  useEffect(() => {
    if (!result) {
      navigate("/register");
      return;
    }

    const timers = [];

    timers.push(
      setTimeout(() => {
        setStatuses(["completed", "processing", "waiting", "waiting", "waiting"]);
      }, STEP_DELAY)
    );

    timers.push(
      setTimeout(() => {
        setStatuses(["completed", "completed", "processing", "waiting", "waiting"]);
      }, STEP_DELAY * 2)
    );

    timers.push(
      setTimeout(() => {
        setStatuses(["completed", "completed", "completed", "processing", "waiting"]);
      }, STEP_DELAY * 3)
    );

    timers.push(
      setTimeout(() => {
        setStatuses(["completed", "completed", "completed", "completed", "processing"]);
      }, STEP_DELAY * 4)
    );

    timers.push(
      setTimeout(() => {
        setStatuses(["completed", "completed", "completed", "completed", "completed"]);

        setTimeout(() => {
          navigate("/success", { state: { result } });
        }, 600);
      }, STEP_DELAY * 5)
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [navigate, result]);

  return (
    <div className="processing-container">
      <div className="processing-card">
        <h1>Processing Patient Request</h1>

        <p>
          Our AI agents are processing the patient information...
        </p>

        <AgentStatusCard
          icon="🤖"
          title="Registration Agent"
          description="Collecting patient information"
          status={statuses[0]}
        />

        <AgentStatusCard
          icon="🤖"
          title="Priority Agent"
          description="Analyzing symptoms"
          status={statuses[1]}
        />

        <AgentStatusCard
          icon="🤖"
          title="Doctor Agent"
          description="Finding available doctor"
          status={statuses[2]}
        />

        <AgentStatusCard
          icon="🤖"
          title="Queue Agent"
          description="Calculating queue position"
          status={statuses[3]}
        />

        <AgentStatusCard
          icon="🤖"
          title="Notification Agent"
          description="Sending notification"
          status={statuses[4]}
        />
      </div>
    </div>
  );
};

export default Processing;
