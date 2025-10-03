// src/components/ProgramLeader/PLClasses.js
import React, { useEffect, useState } from "react";

const PLClasses = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    // TODO: fetch all classes
    setClasses([
      { id:1, name:"BIT Year 1", course:"Intro to IT", schedule:"Mon 10-12" },
      { id:2, name:"BIT Year 2", course:"Web Dev", schedule:"Wed 9-11" },
    ]);
  }, []);

  return (
    <div>
      <h2>Manage Classes</h2>
      <table className="table table-hover">
        <thead>
          <tr>
            <th>Class Name</th>
            <th>Course</th>
            <th>Schedule</th>
          </tr>
        </thead>
        <tbody>
          {classes.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.course}</td>
              <td>{c.schedule}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PLClasses;
