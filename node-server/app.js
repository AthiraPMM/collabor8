require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");

// Initialize Express
const app = express();
// Create HTTP server
const server = http.createServer(app);

// Middleware
app.use(express.json());
app.use(cors());

// Port Setup
const PORT = process.env.APP_PORT || 4002;

// Sample Route
app.get("/", (req, res) => {
    res.status(200).json({
        status: true,
        message: "This is the application home route.",
        data: [],
    });
});

/*
Route related to authetication.
Accepts URL start value and the router object that defines the auth router.
*/
app.use("/api/auth", require("./routes/auth.routes"));

// Handle 404 Routes
app.use("*", (req, res) => {
    res.status(404).json({
        status: false,
        message: "Route not found",
        data: [],
    });
});

app.get("/users/:id", (req, res) => {
  const { id } = req.params; // ✅ match the route

  // TODO: check DB with id
  console.log("User ID:", id);

  res.json({ valid: true });
});

// Start Server
server.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

module.exports = server;

