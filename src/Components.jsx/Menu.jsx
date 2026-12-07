import React from "react";
import "./Cafemenu.css";
import img from "C:/Users/user/Desktop/Project React/Project/src/assets/Main.jfif";
import menu1 from "C:/Users/user/Desktop/Project React/Project/src/assets/Menu`1.jfif";
import menu2 from "C:/Users/user/Desktop/Project React/Project/src/assets/Menu2.jfif";
import menu3 from "C:/Users/user/Desktop/Project React/Project/src/assets/menu3.jfif";
import menu4 from "C:/Users/user/Desktop/Project React/Project/src/assets/menu4.jfif";
import { GiCoffeeCup } from "react-icons/gi";
import { SiBuymeacoffee } from "react-icons/si";
import { GiCakeSlice } from "react-icons/gi";
import { GiFrenchFries } from "react-icons/gi";
import { FaRegCopyright } from "react-icons/fa6";

function Details() {
  return (
    <div>
      <div className="topim">
        <img src={img} alt="" height={505} width={998} />
      </div>
      <div className="head">
        <h1 className="head">Our Menu</h1>
      </div>
      <p className="subhead"> A perfect blend of taste and quality</p>
      <div>
        <img src={menu1} alt="" height={200} width={250} className="menu1" />
      </div>
      <div className="coffee">
        <h1>
          <GiCoffeeCup />
          Coffee
        </h1>
        <p>Rich taste in every sip...</p>
      </div>
      <div className="menu1coffee">
      <div className="coffee-menu">
        <h3>Espresso</h3>
        <p>$80</p>
      </div>
      <div className="coffee-menu">
        <h3>Cappuccino</h3>
        <p>$100</p>
      </div>{" "}
      <div className="coffee-menu">
        <h3>Latte</h3>
        <p>$120</p>
      </div>{" "}
      <div className="coffee-menu">
        <h3>Americano</h3>
        <p>$90</p>
      </div>{" "}
      <div className="coffee-menu">
        <h3>Mocha</h3>
        <p>$80</p>
      </div>{" "}
      <div className="coffee-menu">
        <h3>Caramel Macchiato</h3>
        <p>$140</p>
      </div>
      </div>
      <div>
        <img src={menu2} alt="" height={300} width={230} className="menu2" />
      </div>
      <div className="cold-beverages">
        <h1><SiBuymeacoffee />Cold Beverages</h1>
        <p>Cool down with happiness...</p>
      </div>
       <div className="menu2coffee">
      <div className="coldbeverage-menu">
        <h3>Iced Coffee</h3>
        <p>$110</p>
      </div>
      <div className="coldbeverage-menu">
        <h3>Cold Coffee</h3>
        <p>$120</p>
      </div>
      <div className="coldbeverage-menu">
        <h3>Milkshake</h3>
        <p>$130</p>
      </div>
      <div className="coldbeverage-menu">
        <h3>Fresh Juices</h3>
        <p>$100</p>
      </div>
      <div className="coldbeverage-menu">
        <h3>Lemon Soda </h3>
        <p>$90</p>
      </div>
      <div className="coldbeverage-menu">
        <h3>Ice Cream Shake</h3>
        <p>$140</p>
      </div>
      </div>
        <img src={menu3} alt="" height={250} width={250} className="menu-dess" />
      <div className="dessert">
        <h1><GiCakeSlice />Desserts</h1>
        <p>Sweetness in every bits...</p>
      </div>
       <div className="menu3dess">
      <div className="dessert-menu">
        <h3>Chocolate Cake</h3>
        <p>$120</p>
      </div>
      <div className="dessert-menu">
        <h3>Chessecake</h3>
        <p>$140</p>
      </div>
      <div className="dessert-menu">
        <h3>Brownie</h3>
        <p>$100</p>
      </div>
      <div className="dessert-menu">
        <h3>Ice Cream</h3>
        <p>$90</p>
      </div>
      <div className="dessert-menu">
        <h3>Red Velvet Cake </h3>
        <p>$150</p>
      </div>
      <div className="dessert-menu">
        <h3>Fruit Salad</h3>
        <p>$120</p>
      </div>
      </div>
      <img src={menu4} alt="" height={200} width={250} className="snacks" />
      <div className="snackck">
        <h1><GiFrenchFries />Snacks</h1>
        <p>Perfect bites for your cravings...</p>
      </div>
      <div className="fries">
        <div className="snacks-menu">
        <h3>French Fries</h3>
        <p>$90</p>
        </div>
        <div className="snacks-menu">
        <h3>Sandwich</h3>
        <p>$110</p>
        </div><div className="snacks-menu">
        <h3>Veg Pizza</h3>
        <p>$150</p>
        </div><div className="snacks-menu">
        <h3>Panner Roll</h3>
        <p>$130</p>
        </div><div className="snacks-menu">
        <h3>Spring Rolls</h3>
        <p>$120</p>
        </div><div className="snacks-menu">
        <h3>Chicken Nuggets</h3>
        <p>$140</p>
        </div>
      </div>
       <div>
              <p  className="copy"><FaRegCopyright />2026 Harshi Cafe.All Rights Reserved</p>
            </div>
    </div>
  );
}

export default Details;
