// src/components/ProgramLeader/PLReports.js
import React, { useEffect, useState } from "react";

const PLReports = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    // TODO: fetch reports from backend
    setReports([
      { id:1, course:"Web App Dev", lecturer:"Mr. Smith", week:"Week 2", status:"Reviewed" },
      { id:2, course:"DB Systems", lecturer:"Ms. Adams", week:"Week 3", status:"Pending" },
    ]);
  }, []);

  return (
    <div>
      <h2>Reports from PRL</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Course</th>
            <th>Lecturer</th>
            <th>Week</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(r => (
            <tr key={r.id}>
              <td>{r.course}</td>
              <td>{r.lecturer}</td>
              <td>{r.week}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PLReports;
