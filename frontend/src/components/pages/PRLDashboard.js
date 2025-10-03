import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Navbar from "../Common/Navbar";
import Sidebar from "../Common/Sidebar";
import Footer from "../Common/Footer";
import { AuthContext } from "../../context/AuthContext";

const PRLDashboard = () => {
  const { user } = useContext(AuthContext);

  if (!user || user.role !== "programleader") {
    return <Navigate to="/login" />;
  }

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <div className="d-flex">
        <Sidebar role={user.role} />
        <main className="dashboard-container flex-grow-1 p-4">
          <h3 className="mb-4 glow-text">Welcome, {user.name}</h3>

          {/* Dashboard Cards */}
          <div className="dashboard-cards mb-4">
            <div className="card"><h4>Total Lecturers</h4><p className="glow-text">12</p></div>
            <div className="card"><h4>Courses Managed</h4><p className="glow-text">8</p></div>
            <div className="card"><h4>Pending Assignments</h4><p className="glow-text">3</p></div>
          </div>

          {/* Main content replaces here */}
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default PRLDashboard;
