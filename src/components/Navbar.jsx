import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("ROLE"); // STUDENT | DONOR | ADMIN
  const isLoggedIn = localStorage.getItem("ORG");
  const isAdmin = localStorage.getItem("token");
  const isAuthenticated = isLoggedIn || isAdmin;

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-bold" to="/">
          STUDY<span className="text-warning">LIFT</span>
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/event">Events</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/donate">Donate</Link>
            </li>

            {!isAuthenticated ? (
              <li className="nav-item dropdown">
                <span
                  className="nav-link dropdown-toggle"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Login
                </span>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><Link className="dropdown-item" to="/student/login">Student</Link></li>
                  <li><Link className="dropdown-item" to="/donor/login">Donor</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><Link className="dropdown-item" to="/admin">Admin</Link></li>
                </ul>
              </li>
            ) : (
              <li className="nav-item">
                <button
                  className="btn btn-outline-warning btn-sm ms-lg-2"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            )}

            {isLoggedIn && role === "STUDENT" && (
              <li className="nav-item">
                <Link className="nav-link" to="/student/dashboard">Dashboard</Link>
              </li>
            )}

            {isLoggedIn && role === "DONOR" && (
              <li className="nav-item">
                <Link className="nav-link" to="/donor/dashboard">Dashboard</Link>
              </li>
            )}

            
          </ul>
        </div>
      </div>
    </nav>
  );
}
