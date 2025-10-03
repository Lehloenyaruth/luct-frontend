import React, { useState, useEffect } from "react";
import axios from "axios";

export default function PRLCourses() {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({ course_name: "", course_code: "" });
  const [message, setMessage] = useState("");

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/courses");
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleChange = (e) => setNewCourse({ ...newCourse, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/courses", newCourse);
      setMessage(res.data.msg || "Course added successfully!");
      setNewCourse({ course_name: "", course_code: "" });
      fetchCourses();
    } catch (err) {
      setMessage(err.response?.data?.msg || "Failed to add course.");
    }
  };

  return (
    <div className="container">
      <h2>Course Management</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            name="course_name"
            placeholder="Course Name"
            value={newCourse.course_name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            name="course_code"
            placeholder="Course Code"
            value={newCourse.course_code}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Add Course
        </button>
      </form>

      <h4>Existing Courses</h4>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Course Name</th>
            <th>Course Code</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id || course.course_id}>
              <td>{course.course_name}</td>
              <td>{course.course_code}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
