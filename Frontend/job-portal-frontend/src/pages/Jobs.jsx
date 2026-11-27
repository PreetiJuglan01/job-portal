import React from "react";
import { useState, useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import JobCard from "../components/JobCard";
import api from "../services/api";
import "./Jobs.css";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const location = useLocation();

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get("keyword")?.toLowerCase().trim() || "";
  const searchedLocation =
    searchParams.get("location")?.toLowerCase().trim() || "";
  const message = location.state?.message;
  const successType = location.state?.successType;
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get("/jobs");
        setJobs(response.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchJobs();
  }, []);

  useEffect(() => {
    if (location.state?.message) {
      const timer = setTimeout(() => {
        navigate("/jobs", {
          replace: true,
          state: null,
        });
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [location.state, navigate]);

  const filteredJobs = jobs.filter((job) => {
    const title = job.jobTitle?.toLowerCase() || "";
    const company = job.companyName?.toLowerCase() || "";
    const jobLocation = job.location?.toLowerCase() || "";

    const matchesKeyword = title.includes(keyword) || company.includes(keyword);

    const matchesLocation = jobLocation.includes(searchedLocation);

    return matchesKeyword && matchesLocation;
  });

  const handleSearch = () => {
    navigate(`/jobs?keyword=${keyword}&location=${location}`);
  };

  return (
    <div className="container-fluid mt-4 px-5 ">
      {message && (
        <div className={`alert alert-${successType} text-center mb-4`}>
          {message}
        </div>
      )}
      <div className="mb-4">
        <div className="row g-3 justify-content-center">
          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text search-icon">
                <i className="fa-solid fa-magnifying-glass  text-muted"></i>
              </span>
              <input
                type="text"
                className="form-control search-input"
                placeholder="Search by job title or company"
                value={searchParams.get("keyword") || ""}
                onChange={(e) => {
                  const params = new URLSearchParams(searchParams);

                  if (e.target.value) {
                    params.set("keyword", e.target.value);
                  } else {
                    params.delete("keyword");
                  }

                  setSearchParams(params);
                }}
              />
            </div>
          </div>

          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text search-icon">
                <i className="fa-solid fa-location-dot  text-muted"></i>
              </span>
              <input
                type="text"
                className="form-control search-input"
                placeholder="Search by location"
                value={searchParams.get("location") || ""}
                onChange={(e) => {
                  const params = new URLSearchParams(searchParams);

                  if (e.target.value) {
                    params.set("location", e.target.value);
                  } else {
                    params.delete("location");
                  }

                  setSearchParams(params);
                }}
              />
            </div>
          </div>
          <div className="col-md-2">
            <button
              className="btn btn-primary search-btn  px-3"
              onClick={handleSearch}
            >
              <i className="fa-solid fa-magnifying-glass me-2"></i>
              Search
            </button>
          </div>
        </div>
      </div>

      <h2 className="mb-4">Available Jobs</h2>

      <div className="row g-4 ">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <JobCard key={job._id} job={job} role="candidate" />
          ))
        ) : (
          <p className="text-center text-muted">
            No jobs found matching your search.
          </p>
        )}
      </div>
    </div>
  );
};

export default Jobs;
