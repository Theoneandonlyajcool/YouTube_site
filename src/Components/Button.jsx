import React from "react";
import "../Styles/Button.css";

const Button = (props) => {
  const { text, icon, Bord } = props;
  return (
    <div>
      <button
        className="Button"
        style={{
          padding: ".5rem 1rem",
          borderRadius: Bord,
          border: "none",
          backgroundColor: "#dfdede",
          cursor: "pointer",
          fontSize: "1.1rem",
          fontWeight: "500",
        }}
      >
        {icon}
        {text}
      </button>
    </div>
  );
};

export default Button;
