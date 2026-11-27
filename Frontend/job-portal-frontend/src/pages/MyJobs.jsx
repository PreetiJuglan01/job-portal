import React from "react";
import { useState, useEffect } from "react";
import api from "../services/api";
import JobCard from "../components/JobCard";
import ActionButton from "../components/ActionButton";

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchMyJobs = async () => {
      try {
        const response = await api.get("/jobs/my-jobs");
        console.log(response);
        console.log(response.data);
        setJobs(response.data);
      } catch (err) {
        console.log(err.message);
      }
    };
    fetchMyJobs();
  }, []);

  return (
    <div className="container-fluid mt-4 px-5 ">
      <h2 className="mb-4">Your Posted Jobs</h2>

      <div className="row g-4 ">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} role="recruiter" />
        ))}
      </div>
    </div>
  );
};

export default MyJobs;
