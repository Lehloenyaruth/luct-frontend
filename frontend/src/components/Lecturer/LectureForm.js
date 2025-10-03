import React, { useState } from "react";
import axios from "axios";

export default function LectureForm() {
  const [form, setForm] = useState({
    faculty_name: "",
    class_name: "",
    week_of_reporting: "",
    date_of_lecture: "",
    course_name: "",
    course_code: "",
    lecturer_name: "",
    actual_students_present: "",
    total_students_registered: "",
    venue: "",
    scheduled_time: "",
    topic_taught: "",
    learning_outcomes: "",
    lecturer_recommendations: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      // Replace URL with your backend endpoint
      const res = await axios.post("http://localhost:5000/api/reports", form);
      setMessage(res.data.msg || "Lecture added successfully!");
      setForm({
        faculty_name: "",
        class_name: "",
        week_of_reporting: "",
        date_of_lecture: "",
        course_name: "",
        course_code: "",
        lecturer_name: "",
        actual_students_present: "",
        total_students_registered: "",
        venue: "",
        scheduled_time: "",
        topic_taught: "",
        learning_outcomes: "",
        lecturer_recommendations: "",
      });
    } catch (err) {
      setMessage(err.response?.data?.msg || "Failed to add lecture.");
    }
  };

  return (
    <div className="container">
      <h2>Lecture Reporting Form</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <input
              type="text"
              className="form-control"
              name="faculty_name"
              placeholder="Faculty Name"
              value={form.faculty_name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <input
              type="text"
              className="form-control"
              name="class_name"
              placeholder="Class Name"
              value={form.class_name}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Add other inputs similarly */}
        <div className="mb-3">
          <input
            type="date"
            className="form-control"
            name="date_of_lecture"
            value={form.date_of_lecture}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            name="course_name"
            placeholder="Course Name"
            value={form.course_name}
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
            value={form.course_code}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            name="lecturer_name"
            placeholder="Lecturer Name"
            value={form.lecturer_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="number"
            className="form-control"
            name="actual_students_present"
            placeholder="Actual Students Present"
            value={form.actual_students_present}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="number"
            className="form-control"
            name="total_students_registered"
            placeholder="Total Students Registered"
            value={form.total_students_registered}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            name="venue"
            placeholder="Venue"
            value={form.venue}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            name="scheduled_time"
            placeholder="Scheduled Lecture Time"
            value={form.scheduled_time}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <textarea
            className="form-control"
            name="topic_taught"
            placeholder="Topic Taught"
            value={form.topic_taught}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <textarea
            className="form-control"
            name="learning_outcomes"
            placeholder="Learning Outcomes"
            value={form.learning_outcomes}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <textarea
            className="form-control"
            name="lecturer_recommendations"
            placeholder="Lecturer Recommendations"
            value={form.lecturer_recommendations}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit Lecture
        </button>
      </form>
    </div>
  );
}
