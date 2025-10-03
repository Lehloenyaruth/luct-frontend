// src/components/PrincipalLecturer/PRLCourses.js
import React, { useEffect, useState } from "react";

const PRLCourses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // TODO: fetch courses from backend
    setCourses([
      { id: 1, code: "WAD2110", name: "Web App Dev", lecturer: "Mr. Smith" },
      { id: 2, code: "OOP2201", name: "Object Oriented Programming", lecturer: "Ms. Jones" },
    ]);
  }, []);

  return (
    <div>
      <h2>Courses Under My Stream</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Name</th>
            <th>Assigned Lecturer</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(c => (
            <tr key={c.id}>
              <td>{c.code}</td>
              <td>{c.name}</td>
              <td>{c.lecturer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PRLCourses;
