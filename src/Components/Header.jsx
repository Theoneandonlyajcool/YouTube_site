import React from "react";
import "../Styles/Header.css";
import Button from "./Button";

const Header = (props) => {
  const { image } = props;
  return (
    // Container
    <div className="Header_cont">
      {/* Child */}
      <div className="Header_child">
        {/* Menu icon And youtube logo */}

        <div className="L_I">
          {/* Icon */}
          <div className="icons">
            <i class="fa-solid fa-bars"></i>
          </div>

          {/* Logo */}
          <div className="logo">
            <img src="/Images/YouTube_logo-removebg-preview.png" alt="" />
            <h2>YouTube</h2>
          </div>
        </div>

        {/* Seearch bar and mic icon */}

        <div className="Search">
          {/* Input */}

          <div className="Search_and_input_cont">
            {/* Input */}
            <div className="input_holder">
              <input type="text" name="" id="" placeholder="Search" />
            </div>

            {/* Search_icon */}
            <div className="search_holder">
              <i class="fa-solid fa-magnifying-glass"></i>
            </div>
          </div>

          {/* Microphone */}

          <div className="mic">
            <i class="fa-solid fa-microphone"></i>
          </div>
        </div>

        {/* User profiles.... */}

        <div className="us_p">
          {/* button */}
          <div>
            <Button
              text={"Create"}
              icon={<i class="fa-solid fa-plus"></i>}
              Bord="10rem"
            />
          </div>

          {/* Notifications bell */}
          <div className="icon">
            <i class="fa-regular fa-bell"></i>
          </div>

          {/* User image */}
          <div className="image_holder">
            <img src="/Images/new_profile_pic_dis.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
