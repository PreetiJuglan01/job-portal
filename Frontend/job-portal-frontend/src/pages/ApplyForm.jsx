import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const ApplyForm = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resume: null,
    coverLetter: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.resume) {
      setMessage("Please upload your resume.");
      setSuccessType("danger");
      return;
    }

    if (formData.resume.size > 5 * 1024 * 1024) {
      setMessage("Resume must be smaller then 5 MB");
      return;
    }
    const applicationData = new FormData();

    applicationData.append("job", jobId);
    applicationData.append("name", formData.name);
    applicationData.append("email", formData.email);
    applicationData.append("resume", formData.resume);
    applicationData.append("coverLetter", formData.coverLetter);

    try {
      setLoading(true);
      setMessage("");

      const response = await api.post("/applications", applicationData);

      setMessage("Application Submitted Successfully");
      setSuccessType("success");
    } catch (error) {
      if (error.response?.status === 409) {
        setMessage("You have already applied for this job.");
        setSuccessType("warning");
      } else {
        setMessage(error.response?.data?.message);
        setSuccessType("danger");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-7">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5">
              <h2 className="fw-bold mb-2">Apply for this Position</h2>
              {message && (
                <div className={`alert alert-${successType} mt-3`}>
                  {message}
                </div>
              )}
              <p className="text-muted mb-4">
                Fill in your details to submit your application.
              </p>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="fullname" className="form-label fw-semibold">
                    Full Name
                  </label>
                  <input
                    type="text "
                    className="form-control"
                    placeholder="Enter your full name"
                    name="name"
                    id="fullname"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email address"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Upload Resume <span className="text-danger">*</span>
                  </label>
                  <input
                    type="file"
                    className="form-control"
                    accept=".pdf"
                    onChange={(e) =>
                      setFormData({ ...formData, resume: e.target.files[0] })
                    }
                    required
                  />
                  <small className="text-muted">
                    PDF format only (maximum 5 MB)
                  </small>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Cover Letter <span className="text-muted">(Optional)</span>
                  </label>
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Introduce yourself and explain why you're interested in this position..."
                    value={formData.coverLetter}
                    onChange={(e) =>
                      setFormData({ ...formData, coverLetter: e.target.value })
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyForm;
