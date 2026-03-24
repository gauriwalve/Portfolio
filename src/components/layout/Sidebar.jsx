// Sidebar Component
// This component shows the left navigation menu
// On desktop → fixed sidebar
// On mobile → sidebar opens with hamburger menu

import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaCode,
  FaFolder,
  FaEnvelope,
  FaBars,
  FaTimes
} from "react-icons/fa";

import profileImg from "../../assets/images/gauri-img.webp";

const Sidebar = () => {

  // State to control sidebar open/close in mobile view
  const [open, setOpen] = useState(false);

  // Function to toggle sidebar
  const toggleMenu = () => {
    setOpen(!open);
  };

  return (
    <>
      {/* ==============================
          Mobile Hamburger Menu Icon
          Visible only on small screens
      ============================== */}
      <div className="mobile-menu">
        <FaBars size={24} onClick={toggleMenu} />
      </div>

      {/* ==============================
          Sidebar Navigation
          "open" class added when menu is open
      ============================== */}
      <div className={`sidebar ${open ? "open" : ""}`}>

        {/* Close Button (only for mobile sidebar) */}
        <div className="close-btn">
          <FaTimes size={20} onClick={toggleMenu} />
        </div>

        {/* ==============================
            Profile Section
        ============================== */}
        <div className="text-center">
          <img
            src={profileImg}
            alt="Gauri Walve"
            className="profile-img"
          />

          <h4>Gauri Walve</h4>
          <p>Frontend Developer</p>
        </div>

        {/* ==============================
            Navigation Links
        ============================== */}
        <nav className="nav-links">

          {/* Home */}
          <NavLink to="/" end onClick={() => setOpen(false)}>
            <FaHome className="me-2"/> Home
          </NavLink>

          {/* About */}
          <NavLink to="/about" onClick={() => setOpen(false)}>
            <FaUser className="me-2"/> About
          </NavLink>

          {/* Skills */}
          <NavLink to="/skills" onClick={() => setOpen(false)}>
            <FaCode className="me-2"/> Skills
          </NavLink>

          {/* Projects */}
          <NavLink to="/projects" onClick={() => setOpen(false)}>
            <FaFolder className="me-2"/> Projects
          </NavLink>

          {/* Contact */}
          <NavLink to="/contact" onClick={() => setOpen(false)}>
            <FaEnvelope className="me-2"/> Contact
          </NavLink>

        </nav>
      </div>
    </>
  );
};

export default Sidebar;