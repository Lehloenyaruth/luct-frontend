import React, { useEffect, useState } from "react";
import axios from "axios";
import FeedbackForm from "./FeedbackForm";

export default function ReportsView() {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reports");
        setReports(res.data);
      } catch (err) {
        console.error("Failed to fetch reports:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  if (loading) return <p>Loading reports...</p>;

  return (
    <div className="container">
      <h2>Reports View</h2>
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
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.length === 0 && (
            <tr>
              <td colSpan="9" className="text-center">
                No reports found.
              </td>
            </tr>
          )}
          {reports.map((report) => (
            <tr key={report.id || report.report_id}>
              <td>{report.faculty_name}</td>
              <td>{report.class_name}</td>
              <td>{report.date_of_lecture}</td>
              <td>{report.course_name}</td>
              <td>{report.lecturer_name}</td>
              <td>{report.actual_students_present}</td>
              <td>{report.total_students_registered}</td>
              <td>{report.venue}</td>
              <td>
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => setSelectedReport(report.report_id)}
                >
                  Give Feedback
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedReport && (
        <FeedbackForm reportId={selectedReport} />
      )}
    </div>
  );
}
