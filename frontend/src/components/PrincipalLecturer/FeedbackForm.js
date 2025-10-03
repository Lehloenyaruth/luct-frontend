import React, { useState } from "react";
import axios from "axios";

export default function FeedbackForm({ reportId }) {
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Replace URL with your backend endpoint
      const res = await axios.post(
        `http://localhost:5000/api/reports/${reportId}/feedback`,
        { feedback }
      );
      setMessage(res.data.msg || "Feedback submitted successfully!");
      setFeedback("");
    } catch (err) {
      setMessage(err.response?.data?.msg || "Failed to submit feedback.");
    }
  };

  return (
    <div className="container">
      <h3>Provide Feedback</h3>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Enter feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit Feedback
        </button>
      </form>
    </div>
  );
}
