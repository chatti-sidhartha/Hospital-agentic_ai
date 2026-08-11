import "../styles/DoctorPatientTable.css";

const DoctorPatientTable = ({ patients, onAction }) => {
  return (
    <div className="doctor-table-container">

      <table className="doctor-table">

        <thead>
          <tr>
            <th>Queue Token</th>
            <th>Patient Name</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {patients.map((patient, index) => (

            <tr key={patient.id || index}>

              <td>{patient.token}</td>

              <td>{patient.name}</td>

              <td>{patient.priority}</td>

              <td>{patient.status}</td>

              <td>
                {
                  patient.status === "Completed" ? (

                    <span>—</span>

                  ) : patient.status === "Waiting" ? (

                    <button className="start-btn" onClick={() => onAction?.(patient)}>
                      Start Treatment
                    </button>

                  ) : (

                    <button className="complete-btn" onClick={() => onAction?.(patient)}>
                      Complete Treatment
                    </button>

                  )
                }
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default DoctorPatientTable;
