import { useState, useRef, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Plus,
  FileText,
  MapPin,
  Home,
  User,
  LogOut,
  Menu,
  X,
  ShieldAlert,
  ChevronDown,
} from "lucide-react";
import "./Navbar.css";
import { useAuth } from "../../../auth/useAuth.jsx";
import { logoutRequest } from "../../../utils/logoutRequest.jsx";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const menuRef = useRef(null);

  async function handleLogout() {
    try {
      await logoutRequest();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      logout();
      navigate("/");
    }
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close mobile drawer on route change or ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setShowDropdown(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="citizen-navbar">
      <div className="citizen-navbar-container">
        {/* Brand */}
        <Link to="/" className="citizen-brand" onClick={() => setMenuOpen(false)}>
          <div className="citizen-brand-logo">
            <ShieldAlert size={20} strokeWidth={2.4} />
          </div>
          <div className="citizen-brand-text">
            <span className="citizen-logo-main">
              <strong>Jan</strong>Solve
            </span>
            <span className="citizen-logo-sub">CIVIC ACTION</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="citizen-nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `citizen-nav-item ${isActive ? "citizen-nav-item--active" : ""}`
            }
          >
            <Home size={17} />
            <span>Overview</span>
          </NavLink>

          <NavLink
            to="/nearby-issues"
            className={({ isActive }) =>
              `citizen-nav-item ${isActive ? "citizen-nav-item--active" : ""}`
            }
          >
            <MapPin size={17} />
            <span>Nearby Issues</span>
          </NavLink>

          <NavLink
            to="/my-reports"
            className={({ isActive }) =>
              `citizen-nav-item ${isActive ? "citizen-nav-item--active" : ""}`
            }
          >
            <FileText size={17} />
            <span>My Reports</span>
          </NavLink>
        </nav>

        {/* Right Actions: CTA + Auth */}
        <div className="citizen-navbar-actions">
          {/* Prominent Report an Issue Button */}
          <Link to="/issues/new" className="citizen-cta-btn">
            <Plus size={18} strokeWidth={2.6} />
            <span>Report an Issue</span>
          </Link>

          {/* User Profile / Auth State */}
          {currentUser ? (
            <div className="citizen-profile-wrapper" ref={menuRef}>
              <button
                type="button"
                className="citizen-profile-trigger"
                onClick={() => setShowDropdown((prev) => !prev)}
                aria-expanded={showDropdown}
                aria-label="User menu"
              >
                <div className="citizen-avatar">
                  {currentUser.name
                    ? currentUser.name.charAt(0).toUpperCase()
                    : "U"}
                </div>
                <div className="citizen-user-info">
                  <span className="citizen-user-name">
                    {currentUser.name || "Citizen"}
                  </span>
                  <span className="citizen-user-tag">Verified Citizen</span>
                </div>
                <ChevronDown
                  size={15}
                  className={`citizen-chevron ${showDropdown ? "citizen-chevron--open" : ""}`}
                />
              </button>

              {showDropdown && (
                <div className="citizen-dropdown-menu">
                  <div className="citizen-dropdown-header">
                    <strong>{currentUser.name || "Citizen"}</strong>
                    <span>{currentUser.email || "citizen@jansolve.org"}</span>
                  </div>
                  <div className="citizen-dropdown-divider" />
                  <button
                    type="button"
                    className="citizen-dropdown-item"
                    onClick={() => {
                      setShowDropdown(false);
                      navigate("/my-reports");
                    }}
                  >
                    <FileText size={16} />
                    <span>My Submissions</span>
                  </button>
                  <div className="citizen-dropdown-divider" />
                  <button
                    type="button"
                    className="citizen-dropdown-item citizen-dropdown-item--danger"
                    onClick={() => {
                      setShowDropdown(false);
                      handleLogout();
                    }}
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="citizen-auth-buttons">
              <Link to="/login" className="citizen-login-btn">
                <User size={16} />
                <span>Sign In</span>
              </Link>
            </div>
          )}

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="citizen-mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <div className="citizen-mobile-backdrop" onClick={() => setMenuOpen(false)} />
      )}
      <div className={`citizen-mobile-menu ${menuOpen ? "citizen-mobile-menu--open" : ""}`}>
        <div className="citizen-mobile-links">
          <NavLink
            to="/"
            end
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `citizen-mobile-item ${isActive ? "citizen-mobile-item--active" : ""}`
            }
          >
            <Home size={19} />
            <span>Overview</span>
          </NavLink>

          <NavLink
            to="/nearby-issues"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `citizen-mobile-item ${isActive ? "citizen-mobile-item--active" : ""}`
            }
          >
            <MapPin size={19} />
            <span>Nearby Issues</span>
          </NavLink>

          <NavLink
            to="/my-reports"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `citizen-mobile-item ${isActive ? "citizen-mobile-item--active" : ""}`
            }
          >
            <FileText size={19} />
            <span>My Reports</span>
          </NavLink>

          <div className="citizen-mobile-divider" />

          <Link
            to="/issues/new"
            onClick={() => setMenuOpen(false)}
            className="citizen-mobile-cta"
          >
            <Plus size={19} strokeWidth={2.4} />
            <span>Report an Issue</span>
          </Link>

          <div className="citizen-mobile-divider" />

          {currentUser ? (
            <div className="citizen-mobile-user-section">
              <div className="citizen-mobile-user-card">
                <div className="citizen-avatar">
                  {currentUser.name
                    ? currentUser.name.charAt(0).toUpperCase()
                    : "U"}
                </div>
                <div>
                  <strong>{currentUser.name || "Citizen"}</strong>
                  <p>{currentUser.email || "citizen@jansolve.org"}</p>
                </div>
              </div>
              <button
                type="button"
                className="citizen-mobile-logout"
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
              >
                <LogOut size={17} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="citizen-mobile-auth">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="citizen-mobile-login"
              >
                <User size={18} />
                <span>Sign In to Account</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}