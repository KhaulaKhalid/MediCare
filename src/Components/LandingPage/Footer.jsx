import "../../styles/Footer.css";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaTelegramPlane,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import footer1 from "../../assets/Footer.jpg";
import footer2 from "../../assets/Footer.jpg2.jpg";
import footer3 from "../../assets/Footer.jpg3.jpg";
import footer4 from "../../assets/Footer.jpg4.jpg";
import footer5 from "../../assets/Footer.jpg5.jpg";
import footer6 from "../../assets/Footer.jpg6.jpg";

function Footer() {
  return (
    <footer className="footer">

      {/* Gallery */}

      <div className="footer-gallery">

        <img src={footer1} alt="" />
        <img src={footer2} alt="" />
        <img src={footer3} alt="" />
        <img src={footer4} alt="" />
        <img src={footer5} alt="" />
        <img src={footer6} alt="" />

      </div>

      {/* Main Footer */}

      <div className="footer-container">

        {/* Logo */}

        <div className="footer-box">

          <h2>
            <span>Medi</span>Care
          </h2>

          <p className="footer-desc">
            We help restore strength and motion with expert medical
            care that empowers your wellness journey every day.
          </p>

          <div className="social-icons">

            <a href="#">
              <FaTelegramPlane />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaYoutube />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

          </div>

        </div>

        {/* Contact */}

        <div className="footer-box">

          <h3>Contact Us</h3>

          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>
              6935 Todds Lane
              <br />
              San Antonio, TX 98336
            </span>
          </div>

          <div className="contact-item">
            <FaPhoneAlt />
            <span>+92 300 1234567</span>
          </div>

          <div className="contact-item">
            <FaEnvelope />
            <span>contact@medicare.com</span>
          </div>

        </div>

        {/* Services */}

        <div className="footer-box">

          <h3>Services</h3>

          <ul className="footer-links">

            <li>
              <Link to="/services">
                Physiotherapy Tips
              </Link>
            </li>

            <li>
              <Link to="/services">
                Injury Recovery
              </Link>
            </li>

            <li>
              <Link to="/services">
                Stretching Techniques
              </Link>
            </li>

            <li>
              <Link to="/services">
                Sports Injury Care
              </Link>
            </li>

            <li>
              <Link to="/services">
                Joint Health Tips
              </Link>
            </li>

          </ul>

        </div>

        {/* Quick Links */}

        <div className="footer-box">

          <h3>Quick Links</h3>

          <ul className="footer-links">

            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/about">About</Link>
            </li>

            <li>
              <Link to="/services">Services</Link>
            </li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>

            <li>
              <Link to="/book-appointment">
                Book Appointment
              </Link>
            </li>

          </ul>

          <div className="subscribe">

            <input
              type="email"
              placeholder="Enter your email"
            />

            <button className="!bg-[#37AAB2]">
              Subscribe Now →
            </button>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="footer-bottom">

        <p>
          © 2026 Medicare. All Rights Reserved.
        </p>

        <div>

          <Link to="#">
            Terms
          </Link>

          {" | "}

          <Link to="#">
            Privacy Policy
          </Link>

        </div>

      </div>

    </footer>
  );
}

export default Footer;