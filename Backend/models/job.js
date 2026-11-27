const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const jobSchema = new Schema({
  jobTitle: { type: String, required: true },
  companyName: { type: String, required: true },
  description: { type: String },
  location: { type: String, required: true },
  jobType: {
    type: String,
    required: true,
    enum: ["Full-Time", "Part-Time", "Internship", "Contract"],
  },
  salary: { type: Number, required: true },
  skills: { type: [String], required: true },
  experience: {
    type: String,
    required: true,
    enum: [
      "Fresher",
      "0-1 years",
      "1-2 years",
      "2-3 years",
      "3-5 years",
      "5+ years",
    ],
  },
  postedBy: { type: Schema.Types.ObjectId, ref: "User" },
});

const Job = mongoose.model("job", jobSchema);
module.exports = Job;
