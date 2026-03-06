import React from "react";
import "./Divider.css";

function Divider() {
  return (
    <div className="divider-wrapper">
      <div className="divider-line"></div>
      <svg
        className="divider-curve"
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
      >
        <path 
        d="M0,60 C480,90 960,30 1440,60 L1440,150 L0,150 Z" 
        />
      </svg>
    </div>
  );
}

export default Divider;