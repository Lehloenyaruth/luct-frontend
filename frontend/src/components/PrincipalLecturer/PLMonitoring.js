// src/components/PrincipalLecturer/PRLMonitoring.js
import React, { useEffect, useState } from "react";

const PRLMonitoring = () => {
  const [monitor, setMonitor] = useState([]);

  useEffect(() => {
    // TODO: fetch monitoring stats
    setMonitor([
      { course: "Web App Dev", attendance: "85%", progress: "On Track" },
      { course: "OOP", attendance: "78%", progress: "Needs Attention" },
    ]);
  }, []);

  return (
    <div>
      <h2>Monitoring Overview</h2>
      <ul className="list-group">
        {monitor.map((m, idx) => (
          <li key={idx} className="list-group-item">
            {m.course} - Attendance: {m.attendance} - Progress: {m.progress}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PRLMonitoring;
