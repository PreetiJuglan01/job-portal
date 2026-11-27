import React from "react";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const JobDetails = () => {
  const [job, setJob] = useState(null);
  const [message, setMessage] = useState("");
  const [successType, setSuccessType] = useState("");
  const [resumeFile, setResumeFile] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();

  const handleDelete = async () => {
    try {
      await api.delete(`/jobs/${job._id}`);

      navigate("/jobs", {
        state: {
          message: "Job deleted successfully!",
          successType: "success",
        },
      });
    } catch (error) {
      console.error("Delete error:", error);
      setMessage(error.response?.data?.message || "Failed to delete job");
      setSuccessType("danger");
    }
  };

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await api.get(`/jobs/${id}`);

        setJob(response.data);
      } catch (err) {
        console.log("Error fetching jobs", err.message);
      }
    };
    fetchJob();
  }, [id]);

  return (
    <div className="bg-light min-vh-100 py-5">
      {job && (
        <div className="container">
          {message && (
            <div className={`alert alert-${successType} text-center mb-4`}>
              {message}
            </div>
          )}
          <div className="row justify-content-center">
            <div className="col-lg-9 col-xl-8">
              {/* Main Job Card */}
              <div className="card border-0 shadow-sm rounded-4">
                {/* Job Header */}
                <div className="card-body p-4 p-md-5">
                  <div className="d-flex justify-content-between align-items-start gap-3">
                    <div>
                      <h1 className="fw-bold mb-2">{job.jobTitle}</h1>

                      <p className="text-secondary mb-0 fs-5">
                        📍 {job.location}
                      </p>
                    </div>

                    <span className="badge bg-primary rounded-pill px-3 py-2">
                      Full Time
                    </span>
                  </div>

                  <hr className="my-4" />

                  {/* Job Information */}
                  <div className="row g-3">
                    <div className="col-md-4">
                      <div className="border rounded-3 p-3 h-100">
                        <small className="text-secondary d-block mb-1">
                          Salary
                        </small>
                        <span className="fw-semibold fs-5">₹{job.salary}</span>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="border rounded-3 p-3 h-100">
                        <small className="text-secondary d-block mb-1">
                          Experience
                        </small>
                        <span className="fw-semibold fs-5">
                          {job.experience}
                        </span>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="border rounded-3 p-3 h-100">
                        <small className="text-secondary d-block mb-1">
                          Job Type
                        </small>
                        <span className="fw-semibold fs-5">Full Time</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mt-5">
                    <h4 className="fw-bold mb-3">About the Job</h4>

                    <p className="text-secondary lh-lg mb-0">
                      {job.description}
                    </p>
                  </div>

                  {/* Skills */}
                  <div className="mt-5">
                    <h4 className="fw-bold mb-3">Required Skills</h4>

                    <div className="d-flex flex-wrap gap-2">
                      {job.skills?.map((skill, index) => (
                        <span
                          key={index}
                          className="badge text-primary border border-primary rounded-pill px-3 py-2"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Upload Resume</label>

                    <input
                      type="file"
                      className="form-control"
                      accept=".pdf"
                      onChange={(e) => setResumeFile(e.target.files[0])}
                    />
                  </div>

                  {job.isOwner && (
                    <div className="mt-5 p-4 bg-light rounded-3 d-flex justify-content-between align-items-center flex-wrap gap-3">
                      <div>
                        <h5 className="fw-bold mb-1">Manage this job</h5>

                        <p className="text-secondary mb-0">
                          You can update or remove your job posting.
                        </p>
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-primary px-4"
                          onClick={() => navigate(`/edit-job/${job._id}`)}
                        >
                          Edit Job
                        </button>

                        <button
                          className="btn btn-danger px-4"
                          onClick={handleDelete}
                        >
                          Delete Job
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Apply Section */}
                  {!job.isRecruiter && (
                    <div className="mt-5 p-4 bg-light rounded-3 d-flex justify-content-between align-items-center flex-wrap gap-3">
                      <div>
                        <h5 className="fw-bold mb-1">
                          Interested in this job?
                        </h5>

                        <p className="text-secondary mb-0">
                          Apply now and take the next step in your career.
                        </p>
                      </div>

                      <button
                        className={`btn btn-primary px-4 py-2 ${job.isApplied ? "btn-success" : "btn-primary"}`}
                        onClick={() => navigate(`/apply/${job._id}`)}
                        disabled={job.isApplied}
                      >
                        {job.isApplied ? "Applied" : "Apply Now"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetails;
