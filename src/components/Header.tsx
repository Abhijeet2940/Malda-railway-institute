import React from "react";
import { NavLink } from "react-router-dom";

export const Header: React.FC = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo">MaldaRailwayinstitute</div>
        <nav className="nav">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/institutes">Institutes</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </nav>
      </div>
    </header>
  );
};

