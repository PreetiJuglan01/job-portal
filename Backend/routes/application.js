const Application = require("../models/application");
const Job = require("../models/job");
const User = require("../models/user");
const authMiddleware = require("../middleware/auth");
const upload = require("../middleware/upload");
const uploadResume = require("../utils/uploadResume");
const express = require("express");

const router = express.Router();

router.post("/", authMiddleware, upload.single("resume"), async (req, res) => {
  try {
    let { job, name, email, coverLetter } = req.body;
    const applicant = req.user.userId;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }
    let applicantExists = await User.findById(applicant);

    if (!applicantExists) {
      return res.status(404).json({ message: "You are not registered" });
    }

    if (applicantExists.role !== "candidate") {
      return res
        .status(403)
        .json({ message: "Only candidates can apply for jobs" });
    }

    let jobExists = await Job.findById(job);
    if (!jobExists) {
      return res.status(404).json({ message: "Job Not Found" });
    }

    let isApplied = await Application.findOne({ job, applicant });
    if (isApplied) {
      return res.status(409).json({ message: "You have already applied" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Resume is required" });
    }

    const result = await uploadResume(req.file.buffer, req.file.originalname);

    let application = await Application.create({
      job,
      name,
      email,
      applicant,
      resume: result.secure_url,
      coverLetter,
    });
    console.log(application);
    res.status(201).json({ message: "Application Submitted Successfully" });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

//recruiter
router.get("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId);

    if (!user) {
      res.status(404).json("User not found");
    }

    if (user.role !== "recruiter") {
      return res
        .status(403)
        .json("Only recruiters can access these applications");
    }
    const jobs = await Job.find({ postedBy: userId });

    const jobIds = jobs.map((job) => job._id);

    let applications = await Application.find({
      job: { $in: jobIds },
    })
      .populate("job", "_id jobTitle companyName location jobType")
      .populate("applicant", "name email");

    if (applications.length === 0) {
      return res.status(200).json("No applications yet");
    }
    res.status(200).json(applications);
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Internal Server Error");
  }
});

router.get("/my-applications", authMiddleware, async (req, res) => {
  try {
    let userId = req.user.userId;

    const user = await User.findById(userId);
    if (user.role !== "candidate") {
      res.status(403).json("Only candidated can access their applications");
    }

    let applications = await Application.find({ applicant: userId }).populate(
      "job",
      "jobTitle companyName location jobType experience salary status",
    );
    if (applications.length === 0) {
      return res.status(200).json([]);
    }

    res.status(200).json(applications);
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Internal Server Error ");
  }
});

//candidate
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const applicationId = req.params.id;

    let application = await Application.findById(applicationId).populate(
      "job",
      "jobTitle companyName location jobType salary experience skills description",
    );

    if (!application) {
      return res.status(404).json("Application Not Found");
    }

    if (application.applicant.toString() !== userId) {
      return res.status(403).json("Action Forbidden");
    }

    res.status(200).json(application);
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Something went wrong");
  }
});

//recruiter
router.patch("/:id", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const applicationId = req.params.id;
    const { status } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json("User not found");
    }

    if (user.role !== "recruiter") {
      return res.status(403).json("Only recruiter can update applications");
    }

    let application = await Application.findById(applicationId).populate("job");
    if (!application) {
      return res.status(404).json("Application not found");
    }

    if (userId !== application.job.postedBy.toString()) {
      return res.status(403).json("You are not the owner of this job");
    }

    const updatedApplication = await Application.findByIdAndUpdate(
      applicationId,
      {
        $set: { status },
      },
      { returnDocument: "after", runValidators: true },
    );

    res
      .status(200)
      .json("Application status updated successfully", updatedApplication);
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Internal Server Error");
  }
});

//candidate
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.userId;
    const applicationId = req.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json("User not found");
    }

    if (user.role !== "candidate") {
      return res
        .status(403)
        .json("Only candidate can delete their application");
    }

    let application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json("Application not found");
    }

    if (userId !== application.applicant.toString()) {
      return res.status(403).json("You are not the owner of this application");
    }

    const deletedApplication =
      await Application.findByIdAndDelete(applicationId);

    if (!deletedApplication) {
      return res.status(500).json("Something went wrong");
    }

    res.status(204).json("Application successfully deleted");
  } catch (err) {
    res.status(500).json("Internal Server Error");
  }
});
module.exports = router;
