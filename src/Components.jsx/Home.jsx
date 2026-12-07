import React from "react";
import "./Cafe.css";
import { CgHeart } from "react-icons/cg";
import img from "C:/Users/user/Desktop/Project React/Project/src/assets/Home.jfif";
import { BiSolidCoffeeBean } from "react-icons/bi";
import { PiChefHatLight } from "react-icons/pi";
import { FaRegHeart } from "react-icons/fa";
import { GiSofa } from "react-icons/gi";
import { PiCoffee } from "react-icons/pi";
import { FaRegCopyright } from "react-icons/fa6";
import ikn from 'C:/Users/user/Desktop/Project React/Project/src/assets/Homeimages.jfif'
function Home() {
  return (
    <div className="total">
      <div className="contain">
        <img src={img} alt="" height={505} width={998} />
      </div>
      <div className="contenthome">
        <h3>
          Welcome to Harshi cafe <CgHeart />
        </h3>
      </div>
      <div className="geet">
        <ul>
          <li>Good food</li>
          <li>Great Coffee</li>
          <li>Happy Vibes</li>
        </ul>
      </div>
      <div className="susa">
        <h3> Our Cafe</h3>
        <p>
          At Harshi Cafe, we believe in good food,great coffee and even better
          company,relax and enjoy a cozy experience with your loved ones.
        </p>
      </div>
      <div className="end">
        <h2>Why Choose Us?</h2>
      </div>

      <div className="why">
        <BiSolidCoffeeBean />
        <p>Premium Quality Ingredients</p>
      </div>
      <div className="chef">
        <PiChefHatLight />
        <p>Expert Chefs & Great Taste</p>
      </div>
      <div className="sofa">
        <GiSofa />
        <p>Cozy & Comfortable Ambience</p>
      </div>
      <div className="frnd">
        <FaRegHeart />
        <p>Friendly Service</p>
      </div>
      <div className="lastimg">
          <img src ={ikn} alt="" height={250} width={350} />
      </div>
      <div>
        <p  className="last">
          Life is Better with Coffee
          <CgHeart />
        </p>
        <PiCoffee />
      </div>
      <div>
        <p  className="gopy"><FaRegCopyright />2026 Harshi Cafe.All Rights Reserved</p>
      </div>
    </div>
  );
}

export default Home;
