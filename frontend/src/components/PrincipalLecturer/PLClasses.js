// src/components/PrincipalLecturer/PRLClasses.js
import React, { useEffect, useState } from "react";

const PRLClasses = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    // TODO: fetch classes under PRL stream
    setClasses([
      { id: 1, name: "BIT Year 2 - Web Dev", venue: "Lab A", schedule: "Mon 9-11 AM" },
      { id: 2, name: "DIT Year 3 - OOP", venue: "Lab B", schedule: "Wed 2-4 PM" },
    ]);
  }, []);

  return (
    <div>
      <h2>Classes Under My Stream</h2>
      <table className="table table-hover">
        <thead>
          <tr>
            <th>Class Name</th>
            <th>Venue</th>
            <th>Schedule</th>
          </tr>
        </thead>
        <tbody>
          {classes.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.venue}</td>
              <td>{c.schedule}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PRLClasses;
