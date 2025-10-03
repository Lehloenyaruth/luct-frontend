import React, { useState, useEffect } from "react";
import axios from "axios";

export default function PRLLecturer() {
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedLecturer, setSelectedLecturer] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Fetch courses and lecturers
    const fetchData = async () => {
      try {
        const coursesRes = await axios.get("http://localhost:5000/api/courses");
        setCourses(coursesRes.data);

        const lecturersRes = await axios.get("http://localhost:5000/api/users?role=lecturer");
        setLecturers(lecturersRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:5000/api/courses/${selectedCourse}/assign`, {
        lecturer_id: selectedLecturer,
      });
      setMessage(res.data.msg || "Lecturer assigned successfully!");
    } catch (err) {
      setMessage(err.response?.data?.msg || "Failed to assign lecturer.");
    }
  };

  return (
    <div className="container">
      <h2>Assign Lecturer to Course</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <select
            className="form-select"
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            required
          >
            <option value="">Select Course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.course_name} ({course.course_code})
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <select
            className="form-select"
            value={selectedLecturer}
            onChange={(e) => setSelectedLecturer(e.target.value)}
            required
          >
            <option value="">Select Lecturer</option>
            {lecturers.map((lecturer) => (
              <option key={lecturer.user_id} value={lecturer.user_id}>
                {lecturer.name} ({lecturer.email})
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          Assign
        </button>
      </form>
    </div>
  );
}
