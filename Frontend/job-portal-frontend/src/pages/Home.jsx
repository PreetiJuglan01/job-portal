import React from "react";
import { useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <span className="hero-tag">Find your next opportunity</span>
            <h1>
              Find a job that <br /> <span>moves your career forward</span>
            </h1>
            <p>
              Discover opportunities, connnect with companies, and take the next
              step in your career
            </p>
            <div className="hero-search">
              <input
                type="text"
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value);
                }}
                placeholder="Job title or keyword"
              />
              <input
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                }}
                placeholder="Location"
              />
              <button
                className="btn btn-primmary hero-btn"
                onClick={() => {
                  navigate(
                    `/jobs?keyword=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`,
                  );
                }}
              >
                Search Jobs
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <div className="section-heading">
            <h2>Explore by Category</h2>
            <p>Discover opportunities across different industries.</p>
          </div>

          <div className="categories-grid">
            <div
              className="category-card"
              onClick={() => navigate("/jobs?keyword=Software%20Development")}
            >
              <div className="category-icon">💻</div>
              <h5>Software Development</h5>
              <p>Explore software engineering roles.</p>
            </div>

            <div
              className="category-card"
              onClick={() => navigate("/jobs?keyword=Web%20Development")}
            >
              <div className="category-icon">🌐</div>
              <h5>Web Development</h5>
              <p>Build websites and web applications.</p>
            </div>

            <div
              className="category-card"
              onClick={() => navigate("/jobs?keyword=UI%2FUX%20Design")}
            >
              <div className="category-icon">🎨</div>
              <h5>UI/UX Design</h5>
              <p>Create meaningful user experiences.</p>
            </div>

            <div
              className="category-card"
              onClick={() => navigate("/jobs?keyword=Data%20Science")}
            >
              <div className="category-icon">📊</div>
              <h5>Data Science</h5>
              <p>Turn data into useful insights.</p>
            </div>

            <div
              className="category-card"
              onClick={() => navigate("/jobs?keyword=Digital%20Marketing")}
            >
              <div className="category-icon">📢</div>
              <h5>Digital Marketing</h5>
              <p>Grow brands and reach audiences.</p>
            </div>

            <div
              className="category-card"
              onClick={() => navigate("/jobs?keyword=Business%20Development")}
            >
              <div className="category-icon">💼</div>
              <h5>Business Development</h5>
              <p>Build connections and business growth.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
