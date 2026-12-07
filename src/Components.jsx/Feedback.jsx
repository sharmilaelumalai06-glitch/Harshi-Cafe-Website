import React, { useState } from "react";
import "./Cafefeedback.css";
import img from "C:/Users/user/Desktop/Project React/Project/src/assets/Main.jfif";
import { RiSendPlaneFill } from "react-icons/ri";
import { FaRegCopyright } from "react-icons/fa6";

function Feedback() {
  const [rating, setRating] = useState(0);
  const handleSubmit = (e) => {
    e.preventDefault();
      alert("Thankyou for your review!");
      setRating(0);
   
  };
  return (
    <div>
      <img src={img} alt="" height={505} width={998} className="topim" />
      <form onSubmit={handleSubmit}>
        <div className="fdback">
          <h2>Send Your Feedback Here!</h2>
          <br />
          <input type="text" placeholder="Enter your name" required />
          <br />
          <br />
          <input type="email" placeholder="Enter your email" required />
          <br />
          <br />
          <input type="tel" placeholder="Enter your phone number" required />
          <br />
          <br />
          <input type="text" placeholder="Enter your address" required />
          <br />
          <br />
          <textarea placeholder="Your Message" rows={5} required />

          <h5>Rate Your Experience</h5>
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              style={{
                color: star <= rating ? "orange" : "gray",
                cursor: "pointer",
                fontSize: "35px",
              }}
            >
              ★
            </span>
          ))}
          <p>{rating}Out of 5</p>
          <button type="submit">
            <RiSendPlaneFill />
            Send Message
          </button>
        </div>
      </form>

      <p className="fdcopy">
        <FaRegCopyright />
        2026 Harshi Cafe.All Rights Reserved
      </p>
    </div>
  );
}

export default Feedback;
