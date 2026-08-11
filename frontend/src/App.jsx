import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import PatientRegistration from "./pages/PatientRegistration";
import Processing from "./pages/Processing";
import RegistrationSuccess from "./pages/RegistrationSuccess";
import QueueDashboard from "./pages/QueueDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<PatientRegistration />} />
      <Route path="/processing" element={<Processing />} />
      <Route path="/success" element={<RegistrationSuccess />} />
      <Route path="/queue" element={<QueueDashboard />} />
      <Route path="/doctors" element={<DoctorDashboard />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}

export default App;