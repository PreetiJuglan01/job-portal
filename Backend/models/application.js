const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const applicationSchema = Schema({
  job: { type: Schema.Types.ObjectId, ref: "job" },
  name: { type: String, required: true },
  email: { type: String, required: true },
  applicant: { type: Schema.Types.ObjectId, ref: "user" },
  resume: { type: String, required: true },
  coverLetter: { type: String },
  status: {
    type: String,
    enum: ["applied", "shortlisted", "rejected", "selected"],
    default: "applied",
  },
});

const Application = mongoose.model("application", applicationSchema);
module.exports = Application;
