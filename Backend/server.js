const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/job");
const applicationRouter = require("./routes/application");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

connectDB();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());
app.use("/auth", authRoutes);
app.use("/jobs", jobRoutes);
app.use("/applications", applicationRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server is listening on port 5000");
});
