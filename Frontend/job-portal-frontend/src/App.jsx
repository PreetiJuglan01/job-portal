import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignUp from "./pages/SignUp";
import LogIn from "./pages/LogIn";
import Navbar from "./pages/Navbar";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import MyApplications from "./pages/MyApplications";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import PostJob from "./pages/PostJob";
import MyJobs from "./pages/MyJobs";
import EditJob from "./pages/EditJob";
import ApplyForm from "./pages/ApplyForm";
import ProtectedRoute from "./components/ProtectedRoutes";

function App() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route
            path="/my-applications"
            element={
              <ProtectedRoute allowedRole="candidate">
                <MyApplications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-jobs"
            element={
              <ProtectedRoute allowedRole="recruiter">
                <MyJobs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/post-job"
            element={
              <ProtectedRoute allowedRole="recruiter">
                <PostJob />
              </ProtectedRoute>
            }
          />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route
            path="/edit-job/:id"
            element={
              <ProtectedRoute allowedRole="recruiter">
                <EditJob />
              </ProtectedRoute>
            }
          />
          <Route
            path="/apply/:jobId"
            element={
              <ProtectedRoute allowedRole="candidate">
                <ApplyForm />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
