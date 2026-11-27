import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>
              JobPortal<span>.</span>
            </h3>
            <p>
              Find opportunities, build your career, and connect with the right
              people.
            </p>
          </div>

          <div className="footer-links">
            <h5>Quick Links</h5>
            <Link to="/">Home</Link>
            <Link to="/jobs">Browse Jobs</Link>
          </div>

          <div className="footer-links">
            <h5>For Job Seekers</h5>
            <Link to="/jobs">Find Jobs</Link>
            <Link to="/my-applications">My Applications</Link>
          </div>

          <div className="footer-links">
            <h5>For Recruiters</h5>
            <Link to="/my-jobs">My Jobs</Link>
            <Link to="/post-job">Post a Job</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
          <p>Made with care for your career.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
