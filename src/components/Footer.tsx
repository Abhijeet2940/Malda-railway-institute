import React, { useState } from "react";
import BookingForm from "./BookingForm";
import { useNavigate } from "react-router-dom";

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted');
  };

  const handleBookingFormClick = () => {
    navigate('/booking');
  };

  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-main">
          <h3>Malda Railway Institute</h3>
          <p>Eastern Railway</p>
          <form
            className="footer-form"
            onSubmit={onSubmit}
          >
            <h4>Submit Your Entries Here</h4>
            <label className="field">
              <span>Name<span className="required">*</span></span>
              <input type="text" placeholder="Enter your name" required />
            </label>
            <label className="field">
              <span>Email<span className="required">*</span></span>
              <input type="email" placeholder="Enter your email" required />
            </label>
            <button type="submit" className="primary-button">
              Submit
            </button>
          </form>
          <button type="button" className="primary-button" onClick={handleBookingFormClick}>
            Booking Form
          </button>
        </div>
        <div className="footer-links">
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Institutes</h4>
            <ul>
              <li>Malda Railway Institute | Malda</li>
              <li>Sahibganj Railway Institue | Sahibganj</li>
              <li>Bhagalpur Railway Institute | Bhagalpur</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          All copyright reserved &copy; 2025. Made by TowerLink Network Pvt.
          Ltd. in collaboration with Campus Sutra
        </p>
      </div>
    </footer>
  );
};