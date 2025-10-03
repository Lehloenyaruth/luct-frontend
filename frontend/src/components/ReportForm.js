import React, { useState, useEffect } from "react";

const ReportForm = ({ onSubmit, editingReport }) => {
  const [formData, setFormData] = useState({
    facultyName: "",
    className: "",
    weekOfReporting: "",
    dateOfLecture: "",
    courseName: "",
    courseCode: "",
    lecturerName: "",
    actualStudentsPresent: "",
    totalStudentsRegistered: "",
    venue: "",
    scheduledLectureTime: "",
    topicTaught: "",
    learningOutcomes: "",
    lecturerRecommendations: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      facultyName: "",
      className: "",
      weekOfReporting: "",
      dateOfLecture: "",
      courseName: "",
      courseCode: "",
      lecturerName: "",
      actualStudentsPresent: "",
      totalStudentsRegistered: "",
      venue: "",
      scheduledLectureTime: "",
      topicTaught: "",
      learningOutcomes: "",
      lecturerRecommendations: ""
    });
  };

  // Load editing report into form
  useEffect(() => {
    const resetForm = {
      facultyName: "",
      className: "",
      weekOfReporting: "",
      dateOfLecture: "",
      courseName: "",
      courseCode: "",
      lecturerName: "",
      actualStudentsPresent: "",
      totalStudentsRegistered: "",
      venue: "",
      scheduledLectureTime: "",
      topicTaught: "",
      learningOutcomes: "",
      lecturerRecommendations: ""
    };

    if (editingReport) {
      setFormData(editingReport);
    } else {
      setFormData(resetForm);
    }
  }, [editingReport]);

  return (
    <form onSubmit={handleSubmit} className="report-form">
      <input
        type="text"
        name="facultyName"
        placeholder="Faculty Name"
        value={formData.facultyName}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="className"
        placeholder="Class Name"
        value={formData.className}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="weekOfReporting"
        placeholder="Week of Reporting"
        value={formData.weekOfReporting}
        onChange={handleChange}
        required
      />
      <input
        type="date"
        name="dateOfLecture"
        value={formData.dateOfLecture}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="courseName"
        placeholder="Course Name"
        value={formData.courseName}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="courseCode"
        placeholder="Course Code"
        value={formData.courseCode}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="lecturerName"
        placeholder="Lecturer Name"
        value={formData.lecturerName}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="actualStudentsPresent"
        placeholder="Actual Students Present"
        value={formData.actualStudentsPresent}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="totalStudentsRegistered"
        placeholder="Total Students Registered"
        value={formData.totalStudentsRegistered}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="venue"
        placeholder="Venue"
        value={formData.venue}
        onChange={handleChange}
        required
      />
      <input
        type="time"
        name="scheduledLectureTime"
        value={formData.scheduledLectureTime}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="topicTaught"
        placeholder="Topic Taught"
        value={formData.topicTaught}
        onChange={handleChange}
        required
      />
      <textarea
        name="learningOutcomes"
        placeholder="Learning Outcomes"
        value={formData.learningOutcomes}
        onChange={handleChange}
        required
      />
      <textarea
        name="lecturerRecommendations"
        placeholder="Lecturer Recommendations"
        value={formData.lecturerRecommendations}
        onChange={handleChange}
      />
      <button type="submit">
        {editingReport ? "Update Report" : "Submit Report"}
      </button>
    </form>
  );
};

export default ReportForm;
