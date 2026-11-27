import React from "react";
import { useState } from "react";
import api from "../services/api";

const PostJob = () => {
  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    jobType: "",
    description: "",
    skills: "",
    experience: "",
    salary: "",
    location: "",
  });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const skillsArray = formData.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter((skill) => skill !== "");

    const data = { ...formData, skills: skillsArray };
    try {
      const response = await api.post("/jobs", data);
      console.log(response.data);
      setMessage("Job posted successfully!");
      setMessageType("success");
      setFormData({
        jobTitle: "",
        companyName: "",
        jobType: "",
        description: "",
        skills: "",
        experience: "",
        salary: "",
        location: "",
      });
    } catch (err) {
      setMessage("Something went wrong!");
      setMessageType("danger");
      console.log(err.message);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-7">
          <div className="card shadow-sm p-4">
            <h2 className="text-center mb-4">Post a Job</h2>
            {message && (
              <div className={`alert alert-${successType} mb-3 text-center`}>
                {message}
              </div>
            )}
            <form action="" onSubmit={handleSubmit}>
              <div className="form-field">
                <div className="mb-3">
                  <label htmlFor="jobTitle" className="form-label">
                    Job Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="jobTitle"
                    name="jobTitle"
                    placeholder="e.g. Frontend"
                    value={formData.jobTitle}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="companyName" className="form-label">
                    Comapany Name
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
                    Salary(LPA)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="salary"
                    name="salary"
                    placeholder="e.g. 5 "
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
                    <option>Choose one…</option>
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
                    <option>Choose one…</option>
                    <option value="Full-Time">Full-Time</option>
                    <option value="Part-Time">Part-Time</option>
                    <option value="Internship">Internship</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="salary" className="form-label">
                    Location
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="location"
                    name="location"
                    placeholder="e.g. 5 LPA"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-md w-100 ">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostJob;
