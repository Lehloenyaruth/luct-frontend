import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ role }) {
  return (
    <div
      className="bg-light border-end vh-100 p-3"
      style={{ width: "220px", overflowY: "auto" }}
    >
      <h5 className="mb-4 text-primary">Menu</h5>

      <ul className="nav flex-column gap-2">
        {/* ----------------- STUDENT MENU ----------------- */}
        {role === "student" && (
          <>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/student/monitoring"
              >
                📊 Monitoring
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/student/rating"
              >
                ⭐ Rating
              </NavLink>
            </li>
          </>
        )}

        {/* ----------------- LECTURER MENU ----------------- */}
        {role === "lecturer" && (
          <>
            <h6 className="mt-3 text-secondary">Lecturer Panel</h6>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/lecturer/classes"
              >
                📚 Classes
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/lecturer/reports"
              >
                📝 Reports
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/lecturer/monitoring"
              >
                📊 Monitoring
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/lecturer/rating"
              >
                ⭐ Rating
              </NavLink>
            </li>
          </>
        )}

        {/* ----------------- PROGRAM LEADER MENU ----------------- */}
        {role === "prl" && (
          <>
            <h6 className="mt-3 text-secondary">Program Leader Panel</h6>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/prl/courses"
              >
                📚 Courses
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/prl/reports"
              >
                📝 Reports
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/prl/monitoring"
              >
                📊 Monitoring
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/prl/rating"
              >
                ⭐ Rating
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/prl/classes"
              >
                📖 Classes
              </NavLink>
            </li>
          </>
        )}

        {/* ----------------- PRINCIPAL LECTURER MENU ----------------- */}
        {role === "pl" && (
          <>
            <h6 className="mt-3 text-secondary">Principal Lecturer Panel</h6>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/pl/courses"
              >
                📚 Courses
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/pl/reports"
              >
                📝 Reports
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/pl/monitoring"
              >
                📊 Monitoring
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/pl/classes"
              >
                📖 Classes
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/pl/lectures"
              >
                🎓 Lectures
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active fw-bold text-primary" : ""}`
                }
                to="/pl/rating"
              >
                ⭐ Rating
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}
