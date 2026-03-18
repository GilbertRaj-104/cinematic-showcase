import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="logo outfit">
        DEV<span className="text-accent-gradient">PORTFOLIO</span>
      </div>
      <div className="nav-links">
        <a href="#home" className="nav-link">Home</a>
        <a href="#projects" className="nav-link">Work</a>
        <a href="#contact" className="nav-link">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
