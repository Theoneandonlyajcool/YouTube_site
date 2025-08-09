import React from "react";
import "../Styles/Shorts.css";

const Shorts = (props) => {
  // container
  return (
    <div className="Short_cont">
      {/* img */}
      <div className="Short_image_cont">
        <img src={props.image} alt="" />
      </div>

      {/* desc and views */}
      <div className="desc_veiws">
        <div className="short_desc">{props.desc}</div>
        <div className="short_veiws">{props.views} views</div>
      </div>
    </div>
  );
};

export default Shorts;
