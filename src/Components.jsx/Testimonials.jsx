import React from "react";
import "./Cafetestimon.css";
import img from "C:/Users/user/Desktop/Project React/Project/src/assets/Main.jfif";
import profile1 from "C:/Users/user/Desktop/Project React/Project/src/assets/profile1.jfif";
import profile2 from "C:/Users/user/Desktop/Project React/Project/src/assets/profile2.jfif";
import profile3 from "C:/Users/user/Desktop/Project React/Project/src/assets/profile3.jfif";
import profile4 from "C:/Users/user/Desktop/Project React/Project/src/assets/profile4.jfif";
import { FaRegCopyright } from "react-icons/fa6";
import { RiStarHalfSLine } from "react-icons/ri";
import { RiStarSFill } from "react-icons/ri";
function Feedback() {
  return (
    <div>
      <img src={img} alt="" height={505} width={998} className="topim" />

      <div className="lets">
        <h1>Our Testimonials</h1>
        <p>What our customers say about us!</p>
      </div>
      <div className="profile1">
        <img src={profile1} alt="" height={150} width={170} />
        <div className="comment1">
          <h5>
            Arun K.
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
            <RiStarHalfSLine />
          </h5>
          <p>
            "Great food,great coffee and super friendly staff.Highly
            recommended!"
          </p>
        </div>
      </div>
      <div className="profile2">
        <img src={profile2} alt="" height={150} width={170} />
        <div className="comment2">
          <h5>
            Sharvesh M.
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
          </h5>
          <p>
            "A wonderful cafe with delicious food and a peace vibe. 5 stars!"
          </p>
        </div>
      </div>
      <div className="profile3">
        <img src={profile3} alt="" height={150} width={170} />
        <div className="comment3">
          <h5>
            Sneha E.
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
          </h5>
          <p>
            "Harshi Cafe is my happy place! The coffee is absolutely amazing and
            the ambience is so cozy"
          </p>
        </div>
      </div>
      <div className="profile4">
        <img src={profile4} alt="" height={150} width={170} />
        <div className="comment4">
          <h5>
            Nandhini D.
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
            <RiStarSFill />
          </h5>
          <p>
            "The desserts are just perfect.Loved every bite.Will definitely
            visit again!"
          </p>
        </div>
      </div>
      <p className="fah">
        <FaRegCopyright />
        2026 Harshi Cafe.All Rights Reserved
      </p>
    </div>
  );
}

export default Feedback;
