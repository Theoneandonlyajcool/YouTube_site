import React from "react";
import "../Styles/First_video.css";

const First_video = (props) => {
  const { image, duration, desc, name, views, when_uploaded } = props;
  return (
    <div className="video_cont">
      {/* Image */}

      <div className="image_cont">
        <img src={image} alt="" />
        <p>{duration}</p>
      </div>

      {/* second part */}
      <div className="Second_part">
        {/* Profile image */}

        <div className="Profile_image_holder">
          <img src={image} alt="" />
          {/* <img src="" alt="" /> */}
          {/* duration */}
        </div>

        {/* Text */}

        <div className="text">
          {/* Description */}

          <div className="desc">{desc}</div>
          <div>{name}</div>
          <div className="v_d">
            <div>{views} views.</div>
            <div>{when_uploaded}</div>
          </div>
        </div>

        {/* Icon */}

        <div>
          <i class="fa-solid fa-ellipsis-vertical"></i>
        </div>
      </div>
    </div>
  );
};

export default First_video;
