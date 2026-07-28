import "./Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-content">

          <div className="footer-box">
            <div className="logo">
        <div className="logo-icon">&lt;/&gt;</div>
        <h2>Interview<span>Prep</span></h2>
      </div>
            <p>
              Ace your technical interviews with topic-wise questions,
              quizzes, roadmaps and interview notes—all in one place.
            </p>
          </div>

          <div className="footer-box">
            <h3>Quick Links</h3>
            <ul>
              <li>Home</li>
              <li>Topics</li>
              <li>Roadmaps</li>
              <li>Quiz</li>
            </ul>
          </div>

          <div className="footer-box">
            <h3>Contact</h3>

            <p><FaEnvelope className="footer-icon"/> hello@interviewprep.com</p>

            <p><FaPhoneAlt className="footer-icon"/> +91 98765 43210</p>

            <p><FaMapMarkerAlt className="footer-icon"/> Delhi, India</p>

          </div>

          <div className="footer-box">
            <h3>Follow Us</h3>

            <div className="social-icons">
              <FaGithub />
              <FaLinkedin />
              <FaTwitter />
            </div>

          </div>

        </div>

        <div className="footer-bottom">
          © 2026 InterviewPrep. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;