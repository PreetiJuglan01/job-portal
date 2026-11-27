import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const SignUp = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [messageType, setMessageType] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/auth/signup", {
        name,
        email,
        password,
        role,
      });
      setMessage(response.data.message);
      setMessageType("success");

      const userResponse = await api.get("/auth/me");
      setUser(userResponse.data);
      navigate("/jobs");
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
      setMessageType("danger");
    }
  };
  return (
    <div className="container d-flex min-vh-100 justify-content-center align-items-center">
      <div className="card shadow border-0 rounded-4 p-4">
        {message && (
          <div className={`alert alert-${messageType} text-center`}>
            {message}
          </div>
        )}
        <div className="text-center mb-4">
          <h2 className="fw-bold">Create an Account</h2>
          <p className="text-secondary mb-0">
            Join our job portal and find your next opportunity
          </p>
        </div>
        <form action="" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="username" className="form-label fw-semibold">
              Username
            </label>
            <input
              type="text"
              name="username"
              id="username"
              className="form-control form-control-md"
              placeholder="Enter your username"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="form-control form-control-md"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control form-control-md"
              name="password"
              placeholder="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="role" className="form-label fw-semibold"></label>
            <select
              name="role"
              id="role"
              className="form-select form-select-md"
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
              }}
            >
              <option value="" disabled>
                Select the role
              </option>
              <option value="candidate">Candidate</option>
              <option value="recruiter">Recruiter</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-md w-100 ">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
