import React from "react";
import { useState, useEffect } from "react";
import api from "../services/api";
import ApplicationCard from "../components/ApplicationCard";
import "../components/ApplicationCard.css";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await api.get("/applications/my-applications");
        setApplications(response.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  if (loading) {
    return <p>Loading applications...</p>;
  }
  if (applications.length === 0) {
    return <p>You haven't applied for any jobs yet.</p>;
  }
  return (
    <div className="container mt-4 application-page">
      <h4>My Applications</h4>
      <div className="mt-3">
        {applications.map((application) => (
          <ApplicationCard key={application._id} application={application} />
        ))}
      </div>
    </div>
  );
};

export default MyApplications;
