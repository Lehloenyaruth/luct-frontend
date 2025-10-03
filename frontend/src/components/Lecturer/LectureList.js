import React, { useEffect, useState } from "react";
import axios from "axios";

export default function LectureList() {
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reports");
        setLectures(res.data);
      } catch (err) {
        console.error("Failed to fetch lectures:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLectures();
  }, []);

  if (loading) return <p>Loading lectures...</p>;

  return (
    <div className="container">
      <h2>Lectures List</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Faculty</th>
            <th>Class</th>
            <th>Date</th>
            <th>Course</th>
            <th>Lecturer</th>
            <th>Students Present</th>
            <th>Total Students</th>
            <th>Venue</th>
          </tr>
        </thead>
        <tbody>
          {lectures.length === 0 && (
            <tr>
              <td colSpan="8" className="text-center">
                No lectures found.
              </td>
            </tr>
          )}
          {lectures.map((lecture) => (
            <tr key={lecture.id || lecture.report_id}>
              <td>{lecture.faculty_name}</td>
              <td>{lecture.class_name}</td>
              <td>{lecture.date_of_lecture}</td>
              <td>{lecture.course_name}</td>
              <td>{lecture.lecturer_name}</td>
              <td>{lecture.actual_students_present}</td>
              <td>{lecture.total_students_registered}</td>
              <td>{lecture.venue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
