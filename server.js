const express = require("express");
const path = require("path");
const resume = require("../data/resume.json");

const app = express();
const PORT = process.env.PORT || 10000;

// Optional simple API-key protection for the Render demonstration.
// Set API_KEY in Render Environment to enable it.
app.use((req, res, next) => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return next();

  if (req.path === "/" || req.path === "/health") return next();

  if (req.get("x-api-key") !== apiKey) {
    return res.status(401).json({ message: "Unauthorized: provide a valid x-api-key header." });
  }
  next();
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Anjali's Resume API",
    endpoints: ["/health", "/personal", "/experience", "/education", "/skills"]
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "Serverless Resume API Render Demo" });
});

app.get("/personal", (req, res) => res.json(resume.personal));
app.get("/experience", (req, res) => res.json(resume.experience));
app.get("/education", (req, res) => res.json(resume.education));
app.get("/skills", (req, res) => res.json(resume.skills));

app.use((req, res) => res.status(404).json({ message: "Endpoint not found" }));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Resume API is running on port ${PORT}`);
});
