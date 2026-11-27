import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const EditJob = () => {
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    description: "",
    skills: "",
    salary: "",
    experience: "",
    jobType: "",
    location: "",
  });

  const [message, setMessage] = useState("");
  const [successType, setSuccessType] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await api.get(`/jobs/${id}`);

        const job = response.data;

        setFormData({
          jobTitle: job.jobTitle || "",
          companyName: job.companyName || "",
          description: job.description || "",
          skills: job.skills ? job.skills.join(", ") : "",
          salary: job.salary || "",
          experience: job.experience || "",
          jobType: job.jobType || "",
          location: job.location || "",
        });
      } catch (error) {
        console.error("Error fetching job:", error);
      }
    };

    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const skillsArray = formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill);

      const response = await api.patch(`/jobs/${id}`, {
        ...formData,
        skills: skillsArray,
        salary: Number(formData.salary),
      });

      setMessage("Job updated successfully!");
      setSuccessType("success");

      console.log(response.data);

      setTimeout(() => {
        navigate(`/jobs/${id}`);
      }, 1000);
    } catch (error) {
      console.error("Error updating job:", error);

      setMessage(error.response?.data?.message || "Failed to update job");
      setSuccessType("danger");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-7">
          <div className="card shadow-sm p-4">
            <h2 className="text-center mb-4">Edit Job</h2>

            {message && (
              <div className={`alert alert-${successType} mb-3 text-center`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="jobTitle" className="form-label">
                  Job Title
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="jobTitle"
                  name="jobTitle"
                  placeholder="e.g. Frontend Developer"
                  value={formData.jobTitle}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="companyName" className="form-label">
                  Company Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="companyName"
                  name="companyName"
                  placeholder="Enter company name"
                  value={formData.companyName}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label">
                  Description
                </label>
                <textarea
                  className="form-control"
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="Describe the job..."
                  value={formData.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="mb-3">
                <label htmlFor="skills" className="form-label">
                  Skills
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="skills"
                  name="skills"
                  placeholder="e.g. React, Node.js"
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="salary" className="form-label">
                  Salary (LPA)
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="salary"
                  name="salary"
                  placeholder="e.g. 5"
                  value={formData.salary}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="experience" className="form-label">
                  Experience
                </label>
                <select
                  className="form-control"
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                >
                  <option value="">Choose one...</option>
                  <option value="Fresher">Fresher</option>
                  <option value="0-1 years">0-1 years</option>
                  <option value="1-2 years">1-2 years</option>
                  <option value="2-3 years">2-3 years</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="jobType" className="form-label">
                  Job Type
                </label>
                <select
                  className="form-control"
                  id="jobType"
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                >
                  <option value="">Choose one...</option>
                  <option value="Full-Time">Full-Time</option>
                  <option value="Part-Time">Part-Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="location" className="form-label">
                  Location
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="location"
                  name="location"
                  placeholder="e.g. Dehradun"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Update Job
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditJob;
