const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./src/config/db");

const accountRoutes = require("./src/routes/accountRoutes");
const activityRoutes = require("./src/routes/activityRoutes");
const logRoutes = require("./src/routes/logRoutes");
const analyticsRoutes = require("./src/routes/analyticsRoutes");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/accounts", accountRoutes);

app.use("/api/activity", activityRoutes);

app.use("/api/logs", logRoutes);

app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});