import React from "react";
import "./Navbar.css";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <div className="logo-icon">&lt;/&gt;</div>
        <h2>Interview<span>Prep</span></h2>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>

        <li><Link to="/topics">Topics</Link></li>

        <li><Link to="/questions">Questions</Link></li>

        <li><Link to="/quiz">Quiz</Link></li>

        <li><Link to="/roadmaps">Roadmaps</Link></li>

      </ul>

      <div className="nav-right">

        <div className="search-box">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search topics, questions..."
          />
        </div>

        <button className="login-btn">
          Login
        </button>

      </div>

    </nav>
  );
}

export default Navbar;