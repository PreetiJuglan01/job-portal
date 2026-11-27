import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ActionButton from "./ActionButton";
import api from "../services/api";
import "./JobCard.css";

const JobCard = ({ job, role }) => {
  const navigate = useNavigate();
  const [isApplied, setIsApplied] = useState(job.isApplied);

  const handleApply = async () => {
    try {
      const response = await api.post("/applications", {
        job: job._id,
        resume: "",
        coverLetter: "",
      });
      setIsApplied(true);
      alert(response.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <div className="col-md-5 col-lg-3">
      <div
        className="card h-100 shadow-sm job-card"
        onClick={() => navigate(`/jobs/${job._id}`)}
      >
        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-semibold mb-2">{job.jobTitle}</h5>

          <h6 className="card-subtitle text-muted mb-3">
            <i className="fa-regular fa-building me-2"></i>
            {job.companyName}
          </h6>

          <div className="mb-3">
            {job.skills.map((skill, index) => (
              <span className="badge skill-badge me-2 mb-2" key={index}>
                {skill}
              </span>
            ))}
          </div>

          <div className="small text-secondary job-details mb-3">
            <p>
              <i className="fa-solid fa-briefcase"></i>
              <strong>Experience:</strong> {job.experience}
            </p>

            <p>
              <i className="fa-regular fa-clock"></i>
              <strong>Job Type:</strong> {job.jobType}
            </p>

            <p>
              <i className="fa-solid fa-location-dot"></i>
              <strong>Location:</strong> {job.location}
            </p>

            <p>
              <i className="fa-solid fa-indian-rupee-sign"></i>
              <strong>Salary:</strong> {job.salary}
            </p>
          </div>

          <div className="mt-auto">
            <ActionButton
              onViewDetails={() => navigate(`/jobs/${job._id}`)}
              onApply={
                role === "candidate"
                  ? () => navigate(`/apply/${job._id}`)
                  : undefined
              }
              isApplied={isApplied}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
