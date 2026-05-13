import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* COLUMN 1 */}
        <div className="footer-column">
          <h3>Top Colleges</h3>

          <a href="/">MBA Colleges</a>
          <a href="/">Engineering Colleges</a>
          <a href="/">Medical Colleges</a>
          <a href="/">Design Colleges</a>
          <a href="/">Law Colleges</a>
        </div>

        {/* COLUMN 2 */}
        <div className="footer-column">
          <h3>Top Universities</h3>

          <a href="/">Delhi University</a>
          <a href="/">Mumbai University</a>
          <a href="/">Chandigarh University</a>
          <a href="/">Amity University</a>
          <a href="/">LPU University</a>
        </div>

        {/* COLUMN 3 */}
        <div className="footer-column">
          <h3>Study Abroad</h3>

          <a href="/">Study in Canada</a>
          <a href="/">Study in USA</a>
          <a href="/">Study in UK</a>
          <a href="/">Study in Australia</a>
          <a href="/">Study in Germany</a>
        </div>

        {/* COLUMN 4 */}
<div className="footer-column">
  <h3>Quick Links</h3>

  <Link to="/about">About Us</Link>

  <Link to="/contact">Contact Us</Link>

  <Link to="/privacy-policy">
    Privacy Policy
  </Link>

  <Link to="/terms-conditions">
    Terms & Conditions
  </Link>

  <Link to="/careers">Careers</Link>
        
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        © 2026 Skill Hub. All Rights Reserved.
      </div>
    </footer>
  );
}