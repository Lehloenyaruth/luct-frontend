// src/components/Lecturer/LecturerRating.js
import React, { useState } from "react";

const LecturerRating = () => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  const submitRating = (e) => {
    e.preventDefault();
    // TODO: send rating to API
    alert(`Rating submitted: ${rating} stars, comment: ${feedback}`);
    setRating(0);
    setFeedback("");
  };

  return (
    <div>
      <h2>Lecturer Rating</h2>
      <form onSubmit={submitRating}>
        <div className="mb-3">
          <label className="form-label">Select Rating</label>
          <select
            className="form-select"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value="0">--Select--</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} Star{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Feedback</label>
          <textarea
            className="form-control"
            rows="3"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};

export default LecturerRating;
