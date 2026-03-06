import React from "react";
import heroBg from "../assets/images/hero-bg.jpg"; // adjust name if different

function Hero() {
  return (
    <div className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>Unlimited movies, TV shows and more</h1>
        <h2>Starts at ₹149. Cancel at any time.</h2>
        <p>
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="email-box">
          <input type="email" placeholder="Email address" />
          <button>
            Get Started <span className="arrow">›</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
