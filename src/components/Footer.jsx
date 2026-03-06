import React from "react";

function Footer() {
  return (
    <footer className="footer">

      <p className="footer-top">
        Questions? Call 000-800-919-1694
      </p>

      <div className="footer-links">

        <div className="footer-column">
          <a href="#">FAQ</a>
          <a href="#">Investor Relations</a>
          <a href="#">Privacy</a>
          <a href="#">Speed Test</a>
        </div>

        <div className="footer-column">
          <a href="#">Help Centre</a>
          <a href="#">Jobs</a>
          <a href="#">Cookie Preferences</a>
          <a href="#">Legal Notices</a>
        </div>

        <div className="footer-column">
          <a href="#">Account</a>
          <a href="#">Ways to Watch</a>
          <a href="#">Corporate Information</a>
          <a href="#">Only on Netflix</a>
        </div>

        <div className="footer-column">
          <a href="#">Media Centre</a>
          <a href="#">Terms of Use</a>
          <a href="#">Contact Us</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>Netflix India</p>
      </div>

    </footer>
  );
}

export default Footer;