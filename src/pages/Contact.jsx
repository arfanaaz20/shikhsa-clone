import React, { useState } from "react";
import "../styles/Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We will get back to you shortly.");
    setFormData({ name: "", email: "", phone: "", category: "", message: "" });
  };

  return (
    <div className="contact-page">

      {/* ── HERO ── */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We're here to help you with all your education queries</p>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="contact-wrapper">

        {/* LEFT — Info Cards */}
        <div className="contact-info">

          <div className="info-card">
            <div className="info-icon">📍</div>
            <div className="info-text">
              <h3>Our Address</h3>
              <p>
                Info Edge (India) Ltd,<br />
                Ground Floor, Objective, B-2,<br />
                Sector 125, Noida – 201303,<br />
                Uttar Pradesh, India
              </p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">📞</div>
            <div className="info-text">
              <h3>Phone</h3>
              <p>0120 – 3512240</p>
              <span className="info-sub">Mon – Sat, 9 AM – 6 PM</span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">✉️</div>
            <div className="info-text">
              <h3>Email Us</h3>
              <p>
                <a href="mailto:shiksha@infoedge.in">shiksha@infoedge.in</a>
              </p>
              <span className="info-sub">We reply within 24 hours</span>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">🌐</div>
            <div className="info-text">
              <h3>Counselling & Support</h3>
              <p>
                <a href="https://ask.shiksha.com" target="_blank" rel="noreferrer">
                  ask.shiksha.com
                </a>
              </p>
              <span className="info-sub">Expert answers within 24 hrs</span>
            </div>
          </div>

          {/* Social */}
          <div className="contact-social">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="/" className="social-btn youtube">YouTube</a>
              <a href="/" className="social-btn twitter">Twitter</a>
              <a href="/" className="social-btn linkedin">LinkedIn</a>
              <a href="/" className="social-btn instagram">Instagram</a>
            </div>
          </div>

        </div>

        {/* RIGHT — Form */}
        <div className="contact-form-box">
          <h2>Send Us a Message</h2>
          <p className="form-subtitle">
            Fill in the form below and our team will reach out to you shortly.
          </p>

          <form onSubmit={handleSubmit} className="contact-form">

            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="form-group">
                <label>Query Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a category</option>
                  <option>College Admissions</option>
                  <option>Study Abroad Counselling</option>
                  <option>Online Courses</option>
                  <option>Exam Preparation</option>
                  <option>College Predictor Tool</option>
                  <option>College Reviews</option>
                  <option>Campus Ambassador Program</option>
                  <option>Advertise with Us</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="form-group full-width">
              <label>Your Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your query here..."
                rows={5}
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Submit Query →
            </button>

          </form>
        </div>

      </div>

      {/* ── DEPARTMENT SECTION ── */}
      <div className="dept-section">
        <h2>Connect with the Right Team</h2>
        <div className="dept-grid">
          <div className="dept-card">
            <span className="dept-icon">🎓</span>
            <h4>College Admissions</h4>
            <p>Get help with college shortlisting, application forms, and cutoffs.</p>
            <a href="/">Go to College Predictor →</a>
          </div>
          <div className="dept-card">
            <span className="dept-icon">✈️</span>
            <h4>Study Abroad</h4>
            <p>Free & premium counselling for 16 countries. SOP, LOR, Visa prep.</p>
            <a href="/">Talk to a Counsellor →</a>
          </div>
          <div className="dept-card">
            <span className="dept-icon">💻</span>
            <h4>Online Courses</h4>
            <p>37,000+ courses from Coursera, IIMs, IITs, Udemy and more.</p>
            <a href="/">Explore Courses →</a>
          </div>
          <div className="dept-card">
            <span className="dept-icon">🤖</span>
            <h4>Shiksha Assistant</h4>
            <p>AI-powered counsellor answering 50M+ queries a year.</p>
            <a href="/">Ask Now →</a>
          </div>
          <div className="dept-card">
            <span className="dept-icon">📰</span>
            <h4>Media & Press</h4>
            <p>For media inquiries, partnerships and press releases.</p>
            <a href="mailto:shiksha@infoedge.in">Email Us →</a>
          </div>
          <div className="dept-card">
            <span className="dept-icon">💼</span>
            <h4>Advertise with Us</h4>
            <p>Reach 10M+ students. Promote your institution on Shiksha.</p>
            <a href="/">Get in Touch →</a>
          </div>
        </div>
      </div>

    </div>
  );
}