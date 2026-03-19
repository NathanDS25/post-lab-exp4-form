import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3001;

// Middleware to parse URL-encoded and JSON bodies
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Serve static files from dist folder (Vite build output) - only in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, "dist")));
  // Fallback to serve index.html for SPA routing
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "dist", "index.html"));
  });
} else {
  console.log('🚀 Dev mode: API-only server (static/fallback disabled)');
}

// API endpoint for form submission
app.post("/api/submit", (req, res) => {
  const { studentName, branch, year } = req.body;

  // Validate data
  if (!studentName || !branch || !year) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  // Return success response with data
  res.status(200).json({
    success: true,
    message: "Form submitted successfully",
    data: {
      studentName,
      branch,
      year,
    },
  });
});

app.listen(port, () => {
  console.log(`\n✅ Server running at http://localhost:${port}`);
  console.log(`\n📝 For development:`);
  console.log(`   1. Run: npm run dev (in another terminal)`);
  console.log(`   2. Open: http://localhost:5173\n`);
});

