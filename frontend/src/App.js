// src/App.js
import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import './App.css';

// Dashboards
import StudentDashboard from "./components/pages/StudentDashboard";
import LecturerDashboard from "./components/pages/LecturerDashboard";
import PLDashboard from "./components/pages/PLDashboard";
import PRLDashboard from "./components/pages/PRLDashboard";

// Student Pages
import Monitoring from "./components/Student/Monitoring";
import Rating from "./components/Student/Rating";

// Lecturer Pages
import LectureForm from "./components/Lecturer/LectureForm";
import LectureList from "./components/Lecturer/LectureList";

// PL Pages
import PLReports from "./components/PrincipalLecturer/PLReports";
import FeedbackForm from "./components/PrincipalLecturer/FeedbackForm";

// Program Leader Pages
import PRLLecturer from "./components/ProgramLeader/PRLLecturer";
import PRLCourses from "./components/ProgramLeader/PRLCourses";

// Auth
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";

// ✅ Protected Route
const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  // If no user, send to login
  if (!user) return <Navigate to="/login" replace />;

  // If role mismatch, block access
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>

          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student Routes */}
          <Route path="/student" element={
            <ProtectedRoute requiredRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }>
            <Route index element={<Monitoring />} />
            <Route path="monitoring" element={<Monitoring />} />
            <Route path="rating" element={<Rating />} />
          </Route>

          {/* Lecturer Routes */}
          <Route path="/lecturer" element={
            <ProtectedRoute requiredRole="lecturer">
              <LecturerDashboard />
            </ProtectedRoute>
          }>
            <Route index element={<LectureForm />} />
            <Route path="lectureform" element={<LectureForm />} />
            <Route path="lecturelist" element={<LectureList />} />
          </Route>

          {/* PL Routes */}
          <Route path="/pl" element={
            <ProtectedRoute requiredRole="pl">
              <PLDashboard />
            </ProtectedRoute>
          }>
            <Route index element={<PLReports />} />
            <Route path="feedbackform" element={<FeedbackForm />} />
            <Route path="plreports" element={<PLReports />} />
          </Route>

          {/* Program Leader Routes */}
          <Route path="/programleader" element={
            <ProtectedRoute requiredRole="programleader">
              <PRLDashboard />
            </ProtectedRoute>
          }>
            <Route index element={<PRLCourses />} />
            <Route path="prllecturer" element={<PRLLecturer />} />
            <Route path="prlcourses" element={<PRLCourses />} />
          </Route>

          {/* Default */}
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" replace />} />

        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
