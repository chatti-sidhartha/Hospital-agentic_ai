const AgentStatusCard = ({ icon, title, description, status }) => {
  return (
    <div className="agent-card">
      <div className="agent-left">
        <div className="agent-icon">
          {icon}
        </div>

        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        
      </div>

      <div className={status}>
        {status === "completed" && "✔ Completed"}
        {status === "processing" && "⏳ Processing"}
        {status === "waiting" && "Waiting"}
      </div>

    </div>
  );
};

export default AgentStatusCard;