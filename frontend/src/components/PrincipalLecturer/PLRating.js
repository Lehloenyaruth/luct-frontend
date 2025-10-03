// src/components/PrincipalLecturer/PRLRating.js
import React, { useState } from "react";

const PRLRating = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send to backend
    alert(`Rating submitted: ${rating} stars\nComment: ${comment}`);
    setRating(0);
    setComment("");
  };

  return (
    <div>
      <h2>Rate Lecturers</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Select Rating</label>
          <select
            className="form-select"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value="0">--Select--</option>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Star{n>1?'s':''}</option>)}
          </select>
        </div>

        <div className="mb-3">
          <label>Feedback Comment</label>
          <textarea
            className="form-control"
            rows="3"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary">Submit Rating</button>
      </form>
    </div>
  );
};

export default PRLRating;
