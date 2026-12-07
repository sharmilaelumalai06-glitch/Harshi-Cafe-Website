import React from "react";
import "./Cafecontact.css";
import img from "C:/Users/user/Desktop/Project React/Project/src/assets/Main.jfif";
import { FaHeart } from "react-icons/fa";
import { ImLocation } from "react-icons/im";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { FaClock } from "react-icons/fa";
import { GiCoffeeCup } from "react-icons/gi";
import { RiSendPlaneFill } from "react-icons/ri";
import { FaRegCopyright } from "react-icons/fa6";

function Contact() {
  return (
    <div>
      <div className="topim">
        <img src={img} alt="" height={505} width={998} />
      </div>
      <div className="didi">
        <h1>
          Contact Us
          <FaHeart />
        </h1>
        <p>We'd love to hear from you!</p>
      </div>
      <div className="loc">
        <h3>
          <ImLocation />
          Our Address
        </h3>
        <p>123 Coffee Street,Coimbatore-641002</p>
      </div>
      <div className="contact">
        <h3>
          <IoCall />
          Call Us
        </h3>
        <p>+91 95553 78415</p>
      </div>
      <div className="mail">
        <h3>
          <MdEmail />
          Email Us
        </h3>
        <p>harshicafe@gmail.com</p>
        <p>we will reply within 24hrs</p>
      </div>
      <div className="duration">
        <h3>
          <FaClock />
          Our Hours
        </h3>
        <p>Mon-Sun</p>
        <p>7AM-11PM</p>
      </div>

   
      <p className="done">
        <FaRegCopyright />
        2026 Harshi Cafe.All Rights Reserved
      </p>
    </div>
  );
}

export default Contact;
