import React from "react";
import "../Styles/Body.css";
import Button from "./Button";
import First_video from "./First_video";
import Array_for_videos from "./Array1";
import Shorts from "./Shorts";
import Arr_shorts from "./Arr_shorts";
import Arr_shorts2 from "./Arr_shorts2";
import Array2 from "./Array2";

const Body = () => {
  const arr_mapped1 = Array_for_videos.map((ele, idx) => {
    return (
      <First_video
        image={ele.image}
        duration={ele.duration}
        desc={ele.description}
        name={ele.name}
        views={ele.views}
        when_uploaded={ele.when_uploaded}
      />
    );
  });

  const arr_mapped2 = Array2.map((ele) => {
    return (
      <First_video
        image={ele.image}
        duration={ele.duration}
        desc={ele.description}
        name={ele.name}
        views={ele.views}
        when_uploaded={ele.when_uploaded}
      />
    );
  });

  const shorts_mapped = Arr_shorts.map((ele) => {
    return (
      <Shorts image={ele.image} desc={ele.description} views={ele.views} />
    );
  });

  const shorts_mapped2 = Arr_shorts2.map((ele) => {
    return (
      <Shorts image={ele.image} desc={ele.description} views={ele.views} />
    );
  });

  return (
    <div className="body_cont">
      {/* Fixed side bar */}

      <div className="side_bar">
        {/* Home shorts and subscriptions icon */}

        <div className="side_bar_cont">
          {/* Home */}
          <div className="active">
            <img src="/Images/home.svg" alt="" />
            <p>Home</p>
          </div>

          {/* Shorts */}

          <div className="Ic">
            <img src="/Images/24px (4).svg" alt="" />
            <p>Shorts</p>
          </div>

          {/* Subscriptions */}
          <div className="Ic">
            <img src="/Images/24px (2).svg" alt="" />
            <p>Subscriptions</p>
          </div>

          {/* Line */}
          <div className="line"></div>
        </div>

        {/*you, History... */}

        <div className="side_bar_cont">
          <h3>
            You <i class="fa-solid fa-chevron-right"></i>
          </h3>
          {/* Home */}
          <div className="Ic">
            <img src="/Images/24px.svg" alt="" />
            <p>History</p>
          </div>

          {/* Shorts */}

          <div className="Ic">
            <img src="/Images/playlists.svg" alt="" />
            <p>Playlists</p>
          </div>

          {/* Subscriptions */}
          <div className="Ic">
            <img src="/Images/videos.svg" alt="" />
            <p>Your videos</p>
          </div>

          {/* Watch later */}
          <div className="Ic">
            <img src="/Images/videos.svg" alt="" />
            <p>Watch later</p>
          </div>

          {/* Liked videos */}
          <div className="Ic">
            <img src="/Images/24px (3).svg" alt="" />
            <p>Liked videos</p>
          </div>

          {/* Downloads */}
          <div className="Ic">
            <img src="/Images/downloads.svg" alt="" />
            <p>Downloads</p>
          </div>

          {/* Line */}
          <div className="line"></div>
        </div>

        {/* Explore */}
        <div className="side_bar_cont">
          <h3>Explore</h3>
          {/* Music */}
          <div className="Ic">
            <img src="/Images/music.svg" alt="" />
            <p>Music</p>
          </div>

          {/* Shorts */}

          <div className="Ic">
            <img src="/Images/gaming.svg" alt="" />
            <p>Gaming</p>
          </div>

          {/* Subscriptions */}
          <div className="Ic">
            <img src="/Images/news.svg" alt="" />
            <p>News</p>
          </div>

          {/* Watch later */}
          <div className="Ic">
            <img src="/Images/sport.svg" alt="" />
            <p>sport</p>
          </div>

          {/* Line */}
          <div className="line"></div>
        </div>

        {/* More from youtube */}

        <div className="side_bar_cont">
          <h3>More from YouTube</h3>
          {/* Music */}
          <div className="Ic">
            <img src="/Images/24px (5).svg" alt="" />
            <p>YouTube Premium</p>
          </div>

          {/* Shorts */}

          <div className="Ic">
            <img src="/Images/24px (8).svg" alt="" />
            <p>YouTube Studio</p>
          </div>

          {/* Subscriptions */}
          <div className="Ic">
            <img src="/Images/24px (6).svg" alt="" />
            <p>YouTube Music</p>
          </div>

          {/* Watch later */}
          <div className="Ic">
            <img src="/Images/24px (7).svg" alt="" />
            <p>YouTube Kids</p>
          </div>

          {/* Line */}
          <div className="line"></div>
        </div>

        {/* Setting...... */}

        <div className="side_bar_cont">
          {/* Music */}
          <div className="Ic">
            <img src="/Images/Settings.svg" alt="" />
            <p>Settings</p>
          </div>

          {/* Shorts */}

          <div className="Ic">
            <img src="/Images/flag.svg" alt="" />
            <p>Report history</p>
          </div>

          {/* Subscriptions */}
          <div className="Ic">
            <img src="/Images/help.svg" alt="" />
            <p>Help</p>
          </div>

          {/* Watch later */}
          <div className="Ic">
            <img src="/Images/feedback.svg" alt="" />
            <p>Send feedback</p>
          </div>

          {/* Line */}
          <div className="line"></div>
        </div>

        {/* footer info */}
        <div>
          {/* About pres..... */}

          <div></div>

          {/* Terms privacy ..... */}
          <div></div>

          {/* 2025 */}
          <div style={{ marginTop: "2rem" }}>
            <span>
              <i class="fa-regular fa-copyright"></i> 2025 Google LLC
            </span>
          </div>
        </div>
      </div>

      {/* Body content */}

      <div className="main_cnt">
        {/* main child */}
        <div className="main_holder">
          {/* Fixed buttons that are up */}

          <div className="Fb_holder">
            <Button text={"All"} Bord={".5rem"} />
            <Button text={"Music"} Bord={".5rem"} />
            <Button text={"Gaming"} Bord={".5rem"} />
            <Button text={"HTML"} Bord={".5rem"} />
            <Button text={"Live"} Bord={".5rem"} />
            <Button text={"Thrillers"} Bord={".5rem"} />
            <Button text={"Trailers"} Bord={".5rem"} />
            <Button text={"Naruto"} Bord={".5rem"} />
            <Button text={"AMV's"} Bord={".5rem"} />
            <Button text={"Comedy"} Bord={".5rem"} />
            <Button text={"Creativity"} Bord={".5rem"} />
            <Button text={"Api's "} Bord={".5rem"} />
            <Button text={"python"} Bord={".5rem"} />
            <Button text={"C++"} Bord={".5rem"} />
            <Button text={"design"} Bord={".5rem"} />
            <Button text={"Conventions"} Bord={".5rem"} />
            <Button text={"AI"} Bord={".5rem"} />
            <Button text={"uploaded"} Bord={".5rem"} />
            <Button text={"News"} Bord={".5rem"} />
            <Button text={"Javascript"} Bord={".5rem"} />
            <Button text={"Async"} Bord={".5rem"} />
          </div>

          {/* Videos and short's */}
          <div className="videos_shorts">
            {/* First set of video  */}

            <div
              style={{
                display: "flex",

                justifyContent: "space-around",
              }}
            >
              {arr_mapped1}
            </div>

            {/* first set of shorts */}

            <div style={{ marginLeft: "0.5rem", marginTop: "1rem" }}>
              {/* short text and icon */}
              <div
                style={{
                  display: "flex",

                  width: "8rem",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <img src="/Images/shorts.svg" alt="" />
                <h3>Shorts</h3>
              </div>
              <div className="shorts1">{shorts_mapped}</div>
            </div>

            {/*vidoes 2 */}
            <div
              style={{
                display: "flex",

                justifyContent: "space-around",
              }}
            >
              {arr_mapped2}
            </div>

            {/* Shorts 2 */}

            <div style={{ marginLeft: "0.5rem", marginTop: "1rem" }}>
              {/* short text and icon */}
              <div
                style={{
                  display: "flex",

                  width: "8rem",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <img src="/Images/shorts.svg" alt="" />
                <h3>Shorts</h3>
              </div>
              <div className="shorts1">{shorts_mapped2}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
