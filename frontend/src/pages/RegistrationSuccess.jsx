import { useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import "../styles/RegistrationSuccess.css";

const RegistrationSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const result = location.state?.result;

  useEffect(() => {
    if (!result) {
      navigate("/register");
    }
  }, [result, navigate]);

  if (!result) return null;

  return (
    <div className="success-container">
      <div className="success-card">

        <div className="success-icon">✅</div>

        <h1>Registration Successful</h1>

        <p className="success-message">
          Patient has been successfully registered into the hospital queue.
        </p>

        <div className="info-box">
          <span>🎟 Queue Token</span>
          <strong>{result.token}</strong>
        </div>

        <div className="info-box">
          <span>🚨 Priority</span>
          <strong>{result.priority}</strong>
        </div>

        <div className="info-box">
          <span>👨‍⚕️ Assigned Doctor</span>
          <strong>{result.assignedDoctor || "Not assigned"}</strong>
        </div>

        <div className="info-box">
          <span>📍 Queue Position</span>
          <strong>{result.queuePosition ?? "-"}</strong>
        </div>

        <div className="info-box">
          <span>⏱ Estimated Waiting Time</span>
          <strong>{result.estimatedWaitingTime ?? 0} Minutes</strong>
        </div>

       <Link to="/queue">
            <button className="queue-btn">
                View Queue Dashboard →
            </button>
        </Link>

      </div>
    </div>
  );
};

export default RegistrationSuccess;
