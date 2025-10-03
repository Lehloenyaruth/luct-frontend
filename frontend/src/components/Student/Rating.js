import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Rating() {
  const [lectures, setLectures] = useState([]);
  const [selectedLecture, setSelectedLecture] = useState("");
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/lectures"); // Replace with your backend endpoint
        setLectures(res.data);
      } catch (err) {
        console.error("Failed to fetch lectures:", err);
      }
    };

    fetchLectures();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedLecture) {
      setMessage("Please select a lecture.");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/api/lectures/${selectedLecture}/rating`,
        { rating }
      );
      setMessage(res.data.msg || "Rating submitted successfully!");
      setRating(0);
    } catch (err) {
      setMessage(err.response?.data?.msg || "Failed to submit rating.");
    }
  };

  return (
    <div className="container">
      <h2>Rate a Lecture</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <select
            className="form-select"
            value={selectedLecture}
            onChange={(e) => setSelectedLecture(e.target.value)}
            required
          >
            <option value="">Select Lecture</option>
            {lectures.map((lecture) => (
              <option key={lecture.id || lecture.lecture_id} value={lecture.id || lecture.lecture_id}>
                {lecture.course_name} - {lecture.topic_taught} ({lecture.date_of_lecture})
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="rating" className="form-label">Rating (1-5)</label>
          <input
            type="number"
            className="form-control"
            id="rating"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">Submit Rating</button>
      </form>
    </div>
  );
}
