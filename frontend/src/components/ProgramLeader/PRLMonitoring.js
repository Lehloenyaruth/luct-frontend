// src/components/ProgramLeader/PLMonitoring.js
import React, { useEffect, useState } from "react";

const PLMonitoring = () => {
  const [monitoring, setMonitoring] = useState([]);

  useEffect(() => {
    // TODO: fetch data
    setMonitoring([
      { course:"Web App Dev", attendance:"80%", progress:"On Track" },
      { course:"DB Systems", attendance:"74%", progress:"Needs Improvement" },
    ]);
  }, []);

  return (
    <div>
      <h2>Monitoring Overview</h2>
      <ul className="list-group">
        {monitoring.map((m, idx) => (
          <li key={idx} className="list-group-item">
            {m.course} - Attendance: {m.attendance} - {m.progress}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PLMonitoring;
