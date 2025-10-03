import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../components/Auth/Login";
import LecturerDashboard from "../pages/LecturerDashboard";
import StudentDashboard from "../pages/StudentDashboard";
import PRLDashboard from "../pages/PRLDashboard";
import PLDashboard from "../pages/PLDashboard";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/Lecturer" element={<LecturerDashboard />} />
        <Route path="/Student" element={<StudentDashboard />} />
        <Route path="/PrincipalLecturer" element={<PRLDashboard />} />
        <Route path="/ProgramLeader" element={<PLDashboard />} />
      </Routes>
    </Router>
  );
}
