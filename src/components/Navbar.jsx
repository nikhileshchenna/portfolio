import React from "react";
import "./Navbar.css";
import { Links, NavLink } from "react-router-dom";
import zaplogo from "../assets/zap-logo.svg";
const Navbar = () => {
  return (
    <div className="navbar">
      <div className="ps">
        <p>Nikhil's</p>
        <p>PORTFOLIO</p>
      </div>

      <div className="sections">
        <NavLink title="Home Page"
          className={({ isActive }) => (isActive ? "current" : "")}
          to="/"
        >
          Home
        </NavLink>
        <NavLink title="Checkout My Skills"
          className={({ isActive }) => (isActive ? "current" : "")}
          to="/Skills"
        >
          Skills
        </NavLink>
        <NavLink title="See My projects"
          className={({ isActive }) => (isActive ? "current" : "")}
          to="/Projects"
        >
          Projects
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
