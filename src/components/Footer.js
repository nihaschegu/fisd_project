import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>About Us</h4>
          <p>Connect with authentic homestays and explore local attractions with personalized recommendations.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/homestays">Homestays</a></li>
            <li><a href="/attractions">Attractions</a></li>
            <li><a href="/about">About</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>For Hosts</h4>
          <ul>
            <li><a href="/host-register">Become a Host</a></li>
            <li><a href="/host-guide">Hosting Guide</a></li>
            <li><a href="/support">Support</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@homestayapp.com</p>
          <p>Phone: +1-800-STAY-123</p>
          <div className="social-links">
            <a href="#" className="social-link">Facebook</a>
            <a href="#" className="social-link">Twitter</a>
            <a href="#" className="social-link">Instagram</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 HomeStay & Tourism Platform. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
