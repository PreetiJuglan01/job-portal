import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, setUser, loading } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      setUser(null);
      navigate("/login");
    } catch (err) {
      console.log("Logout Error: ", err);
    }
  };

  return (
    <nav className="navbar navbar-expand-md py-3 shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand jobportal-logo" to="/">
          Job<span>Portal</span>
        </Link>

        {/* Mobile menu button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav  mb-2 mb-md-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/jobs">
                Jobs
              </Link>
            </li>
            {user?.role === "candidate" && (
              <li className="nav-item">
                <Link className="nav-link" to="/my-applications">
                  My Applications
                </Link>
              </li>
            )}

            {user?.role === "recruiter" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/post-job">
                    Post Job
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/my-jobs">
                    My Jobs
                  </Link>
                </li>
              </>
            )}
          </ul>
          <div className="d-flex ms-auto gap-2">
            {!loading &&
              (user ? (
                <button
                  className="btn btn-outline-danger"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline-primary">
                    Login
                  </Link>
                  <Link to="/signup" className="btn btn-primary">
                    Signup
                  </Link>
                </>
              ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
