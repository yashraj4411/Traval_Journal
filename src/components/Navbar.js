import React from "react";
import Logo from "../images/Logo.png";

export default function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img className="navbar-logo" src={Logo} alt="logo" />
        <h3 className="navbar-title">My Travel Journal</h3>
      </div>
      <div className="navbar-right">
        <button className="navbar-toggle" onClick={toggleDarkMode}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
}
