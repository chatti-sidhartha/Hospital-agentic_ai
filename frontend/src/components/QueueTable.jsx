import "./../styles/QueueTable.css";

const QueueTable = ({ patients }) => {
  return (
    <div className="queue-table-container">
      <table className="queue-table">
        <thead>
          <tr>
            <th>Queue Token</th>
            <th>Patient Name</th>
            <th>Priority</th>
            <th>Doctor</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient, index) => (
            <tr key={index}>
              <td>{patient.token}</td>
              <td>{patient.name}</td>
              <td>{patient.priority}</td>
              <td>{patient.doctor}</td>
              <td>{patient.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QueueTable;