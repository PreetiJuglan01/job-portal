import React from "react";
import "./ApplicationCard.css";

const ApplicationCard = ({ application }) => {
  return (
    <div className="card shadow-sm mb-3 application-card">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h5 className="card-title">{application.job.jobTitle}</h5>
            <h6>{application.job.companyName}</h6>
          </div>
          <div>
            <span className="application-status">
              {application.status || "Pending"}
            </span>
          </div>
          <hr />
          <div className="application-details">
            <span className="detail-item">
              <i className="bi bi-geo-alt"></i>
              {application.job.location}
            </span>
            <span className="detail-item">{application.job.jobType}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;
