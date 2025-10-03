// src/components/Lecturer/LecturerMonitoring.js
import React, { useState, useEffect } from "react";

const LecturerMonitoring = () => {
  const [attendanceStats, setAttendanceStats] = useState([]);

  useEffect(() => {
    // TODO: fetch from API
    setAttendanceStats([
      { course: "Web Dev", avgAttendance: 85 },
      { course: "OOP", avgAttendance: 78 },
    ]);
  }, []);

  return (
    <div>
      <h2>Monitoring</h2>
      <ul className="list-group">
        {attendanceStats.map((stat, idx) => (
          <li key={idx} className="list-group-item">
            {stat.course}: {stat.avgAttendance}%
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LecturerMonitoring;
