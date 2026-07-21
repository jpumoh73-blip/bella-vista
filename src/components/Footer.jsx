import "../css/Footer.css";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">
          <h2>Bella Vista</h2>

          <p>
            Experience luxury dining with delicious meals,
            premium ingredients, and unforgettable moments.
          </p>

          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>📍 25 Luxury Avenue, Lagos</p>
          <p>📞 +234 8125374873</p>
          <p>✉️ info@bellavista.com</p>
        </div>

        <div className="footer-hours">
          <h3>Opening Hours</h3>

          <p>Monday - Friday</p>
          <p>9:00 AM - 10:00 PM</p>

          <p>Saturday - Sunday</p>
          <p>10:00 AM - 11:00 PM</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Bella Vista. All Rights Reserved.
      </div>

    </footer>
  );
}