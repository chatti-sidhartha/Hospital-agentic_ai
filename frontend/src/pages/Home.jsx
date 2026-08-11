import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Home.css";
import hospital from "../assets/hospital.png"

const Home = () => {
  return (
    <>
      <Navbar />

      <div className="hero">

        <div className="hero-left">

          <h1>
            Smart Hospital Queue Management
            <br />
            using Multi-Agent AI
          </h1>

          <p>
            Intelligent hospital queue management system that
            prioritizes patients, assigns doctors, optimizes waiting
            time and provides real-time updates.
          </p>

          <div className="buttons">

            <Link to="/register">
              <button className="primary">
                Register Patient
              </button>
            </Link>

            <Link to="/queue">
              <button className="secondary">
                View Queue
              </button>
            </Link>

            <Link to="/doctors">
              <button className="doctors">
                Doctors
              </button>
            </Link>

            <Link to="/admin">
              <button className="admin">
                Admin
              </button>
            </Link>

          </div>

        </div>

        <div className="hero-right">

          <img
            src={hospital}
            alt="hospital"
          />

        </div>

      </div>

    </>
  );
};

export default Home;