// src/components/ReportList.js
import React, { useState, useEffect } from "react";

const ReportList = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    // later: fetch reports from backend
    setReports([
      {
        id: 1,
        courseName: "Web Development",
        lecturerName: "Mr. John",
        dateOfLecture: "2025-09-23",
        topicTaught: "React Hooks",
      },
    ]);
  }, []);

  return (
    <div>
      <h2>Reports</h2>
      {reports.length === 0 ? (
        <p>No reports found</p>
      ) : (
        <ul>
          {reports.map((r) => (
            <li key={r.id}>
              {r.courseName} – {r.topicTaught} ({r.dateOfLecture})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ReportList;
