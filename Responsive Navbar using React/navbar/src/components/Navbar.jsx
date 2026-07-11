import React, { useState } from "react";
import "./Navbar.css";
import { NavLink, BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home/Home";
import About from "./About/About";
import Service from "./Services/Service";
import Contact from "./Contact/Contact";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toogleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  }

  // const toogleMenu = () => {
  //   setIsMenuOpen(!isMenuOpen); //yeah current value ko ulta karraha ha current false ho gi Result true ho ga, agar current true ho gi to result false ho ga
  // }

  return (
    <BrowserRouter>
      {" "}
      {/* Classic Routing (BrowserRouter + Routes) */}
      <nav className="navbar">
        <div className="navbar-logo">Website</div>

        <div className="hamburger" onClick={toogleMenu}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>

        <ul className={isMenuOpen ? "navbar-links active" : "navbar-links"}>

          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active-link" : "")}
              onClick={toogleMenu}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={(
                { isActive }, //yeah ik function ha true jab current URL /about ho, false baqi sab time
              ) => (isActive ? "active-link" : "")}
              onClick={toogleMenu}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/service"
              className={({ isActive }) => (isActive ? "active-link" : "")}
              onClick={toogleMenu}
            >
              Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? "active-link" : "")}
              onClick={toogleMenu}
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Navbar;
