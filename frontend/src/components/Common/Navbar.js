import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const renderMenu = () => {
    if (!user) return null;

    switch (user.role) {
      case "student":
        return (
          <>
            <NavLink to="/student/monitoring">Monitoring</NavLink>
            <NavLink to="/student/rating">Rating</NavLink>
          </>
        );
      case "lecturer":
        return (
          <>
            <NavLink to="/lecturer/lectureform">Lecture Form</NavLink>
            <NavLink to="/lecturer/lecturelist">Lecture List</NavLink>
            <NavLink to="/lecturer/monitoring">Monitoring</NavLink>
            <NavLink to="/lecturer/rating">Rating</NavLink>
          </>
        );
      case "prl":
        return (
          <>
            <NavLink to="/prl/courses">Courses</NavLink>
            <NavLink to="/prl/reports">Reports</NavLink>
            <NavLink to="/prl/monitoring">Monitoring</NavLink>
            <NavLink to="/prl/rating">Rating</NavLink>
            <NavLink to="/prl/classes">Classes</NavLink>
          </>
        );
      case "programleader":
        return (
          <>
            <NavLink to="/prl/courses">Course Management</NavLink>
            <NavLink to="/prl/prllecturer">Assign Lecturer</NavLink>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">LUCT Reporting</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="nav-links ms-auto d-flex gap-3 align-items-center">
            {renderMenu()}
            {user && (
              <button onClick={logout} className="auth-btn">
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
