import "./Footer.css";
import {
  ShieldAlert,
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
  HeartHandshake,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="citizen-footer">
      <div className="citizen-footer-container">
        <div className="citizen-footer-grid">
          {/* Brand Column */}
          <div className="citizen-footer-brand">
            <div className="citizen-footer-logo-row">
              <div className="citizen-footer-logo">
                <ShieldAlert size={22} strokeWidth={2.4} />
              </div>
              <span className="citizen-footer-logo-text">
                <strong>Jan</strong>Solve
              </span>
            </div>

            <p className="citizen-footer-desc">
              Empowering citizens to report municipal and societal problems,
              leveraging AI clustering and academic innovation networks to
              accelerate real-world civic solutions.
            </p>

            <div className="citizen-footer-initiative">
              <HeartHandshake size={16} />
              <span>Government & Academic Innovation Initiative</span>
            </div>

            <div className="citizen-social-links">
              <a href="#facebook" aria-label="Facebook" className="citizen-social-icon">
                <FaFacebookF size={15} />
              </a>
              <a href="#instagram" aria-label="Instagram" className="citizen-social-icon">
                <FaInstagram size={15} />
              </a>
              <a href="#twitter" aria-label="Twitter" className="citizen-social-icon">
                <FaTwitter size={15} />
              </a>
              <a href="#linkedin" aria-label="LinkedIn" className="citizen-social-icon">
                <FaLinkedinIn size={15} />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="citizen-footer-col">
            <h4 className="citizen-footer-heading">Platform</h4>
            <div className="citizen-footer-links">
              <Link to="/">Overview & Impact</Link>
              <Link to="/issues/new">Report a Problem</Link>
              <Link to="/nearby-issues">Nearby Community Map</Link>
              <Link to="/my-reports">Track Submissions</Link>
            </div>
          </div>

          {/* Civic Domains Column */}
          <div className="citizen-footer-col">
            <h4 className="citizen-footer-heading">Focus Areas</h4>
            <div className="citizen-footer-links">
              <span className="citizen-footer-text-link">Road & Infrastructure</span>
              <span className="citizen-footer-text-link">Water & Sanitation</span>
              <span className="citizen-footer-text-link">Waste Management</span>
              <span className="citizen-footer-text-link">Public Health & Safety</span>
              <span className="citizen-footer-text-link">Environmental Care</span>
            </div>
          </div>

          {/* Contact Column */}
          <div className="citizen-footer-col">
            <h4 className="citizen-footer-heading">Civic Action Cell</h4>
            <div className="citizen-footer-contact">
              <p>
                <MapPin size={16} />
                <span>Maharashtra Innovation Network, Pune / Nashik</span>
              </p>
              <p>
                <Mail size={16} />
                <span>support@jansolve.org</span>
              </p>
              <p>
                <Phone size={16} />
                <span>Toll-Free Civic Helpline: 1800-JAN-SOLVE</span>
              </p>
            </div>

            <div className="citizen-admin-portal-link">
              <a
                href="http://localhost:5174"
                target="_blank"
                rel="noreferrer"
                className="citizen-admin-link-btn"
              >
                <span>Admin & University Portal</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="citizen-footer-bottom">
          <div className="citizen-footer-copyright">
            &copy; {new Date().getFullYear()} JanSolve Civic Technology Platform. Built for open citizen collaboration and transparent civic governance.
          </div>
          <div className="citizen-footer-badges">
            <span className="citizen-gov-badge">Digital India Aligned</span>
            <span className="citizen-gov-badge">Civic Tech 2.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;