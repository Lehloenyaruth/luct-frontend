import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Monitoring() {
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/lectures"); // Replace with your backend endpoint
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
      <h2>Monitoring Classes</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Course</th>
            <th>Lecturer</th>
            <th>Date</th>
            <th>Topic</th>
            <th>Students Present</th>
            <th>Total Students</th>
          </tr>
        </thead>
        <tbody>
          {lectures.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">
                No lectures available.
              </td>
            </tr>
          )}
          {lectures.map((lecture) => (
            <tr key={lecture.id || lecture.lecture_id}>
              <td>{lecture.course_name}</td>
              <td>{lecture.lecturer_name}</td>
              <td>{lecture.date_of_lecture}</td>
              <td>{lecture.topic_taught}</td>
              <td>{lecture.actual_students_present}</td>
              <td>{lecture.total_students_registered}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
