import React from "react";
import "./Cafegallery.css";
import img from "C:/Users/user/Desktop/Project React/Project/src/assets/Main.jfif";
import { FaRegHeart } from "react-icons/fa";
import Coffee from "C:/Users/user/Desktop/Project React/Project/src/assets/Menu`1.jfif";
import two from "C:/Users/user/Desktop/Project React/Project/src/assets/image1gall.jfif";
import three from "C:/Users/user/Desktop/Project React/Project/src/assets/menu3.jfif";
import four from "C:/Users/user/Desktop/Project React/Project/src/assets/Menu2.jfif";
import five from "C:/Users/user/Desktop/Project React/Project/src/assets/images2gall.jfif";
import six from "C:/Users/user/Desktop/Project React/Project/src/assets/menu4.jfif";
import seven from "C:/Users/user/Desktop/Project React/Project/src/assets/images3gall.jfif";
import eight from "C:/Users/user/Desktop/Project React/Project/src/assets/images4gall.jfif";
import nine from "C:/Users/user/Desktop/Project React/Project/src/assets/images5gall.jfif";
import { FaRegCopyright } from "react-icons/fa6";

function Gallery() {
  return (
    <div>
      <img src={img} alt="" height={505} width={998} className="start" />
      <div className="next">
        <h1>Our Gallery</h1>
        <p>
          Moments of Good Food & Great Vibes
          <FaRegHeart />
        </p>
      </div>
      <img src={Coffee} alt="" height={250} width={300} className="card1" />
      <img src={two} alt="" height={250} width={300} className="two" />
      <img src={three} alt="" height={250} width={300} className="three" />
      <img src={four} alt="" height={250} width={300} className="four" />
      <img src={five} alt="" height={250} width={300} className="five" />
      <img src={six} alt="" height={250} width={300} className="six" />
      <img src={seven} alt="" height={250} width={300} className="seven" />
      <img src={eight} alt="" height={250} width={300} className="eight" />
      <img src={nine} alt="" height={250} width={300} className="nine" />

      <p className="right">
        <FaRegCopyright />
        2026 Harshi Cafe.All Rights Reserved
      </p>
    </div>
  );
}

export default Gallery;
