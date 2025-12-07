const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

// Dummy user for testing
const dummyUser = {
    id: 1,
    email: "test@example.com",
    password: "password123",
    name: "Test User",
};

/**
 * @route   POST /api/auth/login
 * @desc    Login user and return JWT token
 * @access  Public
 */
router.post("/login", (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                status: false,
                message: "Email and password are required",
                data: null,
            });
        }

        // Check credentials against dummy user
        if (email !== dummyUser.email || password !== dummyUser.password) {
            return res.status(401).json({
                status: false,
                message: "Invalid email or password",
                data: null,
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: dummyUser.id, email: dummyUser.email },
            process.env.JWT_SECRET || "your-secret-key",
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            status: true,
            message: "Login successful",
            data: {
                user: {
                    id: dummyUser.id,
                    email: dummyUser.email,
                    name: dummyUser.name,
                },
                token,
            },
        });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({
            status: false,
            message: "Internal server error",
            data: null,
        });
    }
});
router.get("/login", (req, res) => {
//   const { id } = req.params; // ✅ match the route

  // TODO: check DB with id
//   console.log("User ID:", id);

  res.json({ message:"success" });
});


module.exports = router;

