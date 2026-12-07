import React from "react";
import "./Cafeabout.css";
import img from "C:/Users/user/Desktop/Project React/Project/src/assets/Home.jfif";
import about1 from 'C:/Users/user/Desktop/Project React/Project/src/assets/about1.jfif'
import { IoMdHeart } from "react-icons/io";
import { CgCoffee } from "react-icons/cg";
import { FaPeopleGroup } from "react-icons/fa6";
import { GiChestnutLeaf } from "react-icons/gi";
import { TiTick } from "react-icons/ti";
import { FaRegCopyright } from "react-icons/fa6";
function About() {
  return (
    <div>
      <div className="topim">
        <img src={img} alt="" height={505} width={998} />
      </div>
      <div className="contenthome">
        <h3>
          About Us
        </h3>
        <p>Our Story, Our Passion</p>
      </div>
      <div className="story">
        <h2>Our Story</h2>
        <p>Harshi Cafe was born out of a simple idea- to bring people together over great food and coffee.What started as a small cafe has now grown into a cozy spot where friends,families and coffee lovers feel at home.</p>
      </div>
      <div className="subi">
        <h3>Our Mission</h3>
        </div>
        <div className="sun">
        <IoMdHeart />
        <p>Spread Happiness</p>
        </div>
        <div className="san">
        <CgCoffee />
        <p>Serve the Best</p>
      </div>
      <div className="com">
        <FaPeopleGroup />
        <p>Build a Community</p>
      </div>
      <div className="make">
        <GiChestnutLeaf />
        <p>Make it Memorable</p>
      </div>
      <div className="value">
        <h3>Our Values</h3>
        <p><TiTick />Quality Food& Beverages</p>
        <p><TiTick />Warm Hospitality</p>
        <p><TiTick />A Cozy Ambience</p>
        <p><TiTick />Customer Satisfaction</p> </div>
        <div className="imab">
        <img src={about1} alt="" height={230} width={350}/>
     </div>
     <div className="last">
      <p>"Good Coffee.Good Mood."</p>
     </div>
     <div className="kopy">
             <p>
               <FaRegCopyright />
               2026 Harshi Cafe.All Rights Reserved
             </p>
           </div>
    </div>
  );
}

export default About;
