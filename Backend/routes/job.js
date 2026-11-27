const express = require("express");
const Job = require("../models/job");
const authMiddleware = require("../middleware/auth");
const optionalAuthMiddleware = require("../middleware/optionalAuth");
const router = express.Router();
const User = require("../models/user");
const Application = require("../models/application");

router.post("/", authMiddleware, async (req, res) => {
  try {
    const postedBy = req.user.userId;
    const user = await User.findById({ _id: postedBy });

    if (!user) {
      return res.status(404).json("User not found");
    }

    if (user.role !== "recruiter") {
      return res.status(403).json("Only recruiters can add jobs");
    }

    let {
      jobTitle,
      companyName,
      jobType,
      description,
      skills,
      experience,
      salary,
      location,
    } = req.body;

    if (
      !jobTitle ||
      !companyName ||
      !jobType ||
      !location ||
      !salary ||
      !experience
    ) {
      return res.status(400).json({ message: "Required feilds are missing" });
    }

    const job = await Job.create({
      jobTitle,
      companyName,
      jobType,
      postedBy,
      description,
      skills,
      experience,
      salary,
      location,
    });
    res.status(201).json(job);
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Something went wrong");
  }
});

router.get("/", optionalAuthMiddleware, async (req, res) => {
  try {
    let jobs = await Job.find();

    let applications = [];
    if (req.user) {
      applications = await Application.find({ applicant: req.user.userId });
    }

    jobs = jobs.map((job) => {
      const isApplied = applications.some(
        (application) => application.job.toString() === job._id.toString(),
      );

      return { ...job.toObject(), isApplied };
    });

    if (jobs.length === 0) {
      return res.status(200).json([]);
    }
    res.status(200).json(jobs);
  } catch (err) {
    res.status(500).json("Internal Server Error");
  }
});

router.get("/my-jobs", authMiddleware, async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.userId });
    res.status(200).json(jobs);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: "Failed to fetch your jobs" });
  }
});

router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(req.user.userId);

    const job = await Job.findById(id);
    const applications = await Application.find({ applicant: req.user.userId });

    if (!job) {
      return res.status(404).json("Job Not Found");
    }
    const isApplied = applications.some(
      (application) => application.job.toString() === job._id.toString(),
    );

    const isOwner = job.postedBy.toString() === req.user.userId;
    const isRecruiter = user.role === "recruiter";

    res
      .status(200)
      .json({ ...job.toObject(), isApplied, isOwner, isRecruiter });
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Internal Server Error");
  }
});

router.patch("/:id", authMiddleware, async (req, res) => {
  try {
    let { id } = req.params;
    const userId = req.user.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json("User not found");
    }
    if (user.role !== "recruiter") {
      return res.status(403).json("Only recruiter can change jobs");
    }

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json("Job not found");
    }
    if (job.postedBy.toString() !== userId) {
      return res.status(403).json("You can only update your own job");
    }

    let updatedJob = await Job.findByIdAndUpdate(
      id,
      { ...req.body },
      { returnDocument: "after", runValidators: true },
    );

    res.status(200).json(updatedJob);
  } catch (err) {
    res.status(500).json("Internal Server Error");
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    let { id } = req.params;
    const userId = req.user.userId;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "recruiter") {
      return res
        .status(403)
        .json({ message: "Only recruiters can delete jobs" });
    }

    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    if (job.postedBy.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "You are not the owner of the job" });
    }

    await Application.deleteMany({ job: id });
    await Job.findByIdAndDelete(id);

    res.status(200).json({ message: "Job Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});
module.exports = router;
