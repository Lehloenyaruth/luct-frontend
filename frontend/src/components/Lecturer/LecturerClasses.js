// src/components/Lecturer/LecturerClasses.js
import React, { useEffect, useState } from "react";

const LecturerClasses = () => {
  const [classes, setClasses] = useState([]);

  // Example: fetch classes from backend
  useEffect(() => {
    // TODO: Replace with real API
    setClasses([
      { id: 1, name: "BIT Year 1", course: "Web Dev", venue: "Lab 1" },
      { id: 2, name: "DIT Year 2", course: "OOP", venue: "Lab 2" },
    ]);
  }, []);

  return (
    <div>
      <h2>My Classes</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Class</th>
            <th>Course</th>
            <th>Venue</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.course}</td>
              <td>{c.venue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LecturerClasses;
