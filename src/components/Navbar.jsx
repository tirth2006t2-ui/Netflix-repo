import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="https://www.netflix.com/in/" className="logo-link">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
          alt="Netflix"
          className="logo"
        />
      </a>
      <button className="signin">Sign In</button>
    </nav>
  );
}

export default Navbar;