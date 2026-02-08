// import React from 'react';
// import './Navbar.css';
// import { NavLink } from 'react-router-dom';

// const Navbar = () => {
//   return (
//     <header id="navbar">
//       <h1 className="nav-head">Portfolio</h1>

//       <nav id="nav">
//         <h2><NavLink to="/" className="nav-text">Home</NavLink></h2>
//          <h2><NavLink to="/about" className="nav-text">About</NavLink></h2>
//          <h2> <NavLink to="/services" className="nav-text">Projects</NavLink></h2>
//          <h2><NavLink to="/contact" className="nav-text">Contact</NavLink></h2>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;


import React, { useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {

  useEffect(() => {
    const handleScroll = () => {
      const nav = document.getElementById("navbar");
      if (window.scrollY > 20) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header id="navbar">
      <h1 className="nav-head">Portfolio</h1>

      <nav id="nav">
        <span className="nav-text" onClick={() => scrollToSection("home")}>
          Home
        </span>

        <span className="nav-text" onClick={() => scrollToSection("about")}>
          About
        </span>

        <span className="nav-text" onClick={() => scrollToSection("projects")}>
          Projects
        </span>

        <span className="nav-text" onClick={() => scrollToSection("contact")}>
          Contact
        </span>
      </nav>
    </header>
  );
};

export default Navbar;
