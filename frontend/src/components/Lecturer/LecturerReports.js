// src/components/Lecturer/LecturerReports.js
import React, { useEffect, useState } from "react";

const LecturerReports = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    // TODO: fetch reports from API
    setReports([
      {
        id: 1,
        week: "Week 3",
        topic: "React Basics",
        studentsPresent: 45,
      },
    ]);
  }, []);

  return (
    <div>
      <h2>Lecture Reports</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Week</th>
            <th>Topic</th>
            <th>Students Present</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((r) => (
            <tr key={r.id}>
              <td>{r.week}</td>
              <td>{r.topic}</td>
              <td>{r.studentsPresent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LecturerReports;
