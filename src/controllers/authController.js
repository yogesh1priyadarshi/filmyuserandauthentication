const validator = require("validator");
const userService = require("../services/authService");
const { generateJWTToken } = require("../utils/JWTToken");

const signupUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    // Check required fields
    if (!email || !password || !fullName) {
      return res.status(400).json({
        success: false,
        message: "Full Name ,Email and password are required.",
      });
    }

    // Validate email
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format.",
      });
    }

    // Validate password strength
    const isStrongPassword = validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    });

    if (!isStrongPassword) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters long and include uppercase, lowercase, number, and symbol.",
      });
    }

    const newUser = await userService.createUser(fullName, email, password);

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
      data: {
        FullName: newUser.fullName,
        userId: newUser._id,
        email: newUser.email,
        username: newUser.userName,
      },
    });
  } catch (err) {
    console.error("Signup error:", err.message);

    // Check if it's a known error
    if (err.message === "User already exists") {
      return res.status(400).json({
        success: false,
        message: err.message,
      });
    }

    // Otherwise send generic error
    res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    // Validate email
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format.",
      });
    }

    // Validate password strength
    const isStrongPassword = validator.isStrongPassword(password, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    });

    if (!isStrongPassword) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters long and include uppercase, lowercase, number, and symbol.",
      });
    }

    const user = await userService.checkPassword(email, password);

    const filmyJWTToken = generateJWTToken(user);

    res.cookie("filmyJWTToken", filmyJWTToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none", // CSRF protection
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      success: true,
      message: "User Login successfully!",
      data: {
        id:user._id,
        fullName: user.fullName,
        email: user.email,
        userName: user.userName,
      },
    });
  } catch (err) {
    console.error("Signup error:", err.message);

    res.status(err.statusCode || 500).json({
      success: false,
      message: err.message || "Something Went Wrong",
    });
  }
};

const logoutUser = async (req, res) => {
  try {
    // Clear the JWT cookie by setting it to empty and expiring it immediately
   res.clearCookie("filmyJWTToken", {
      httpOnly: true,
      secure:process.env.NODE_ENV === "production" ,       // ❌ use true in production (HTTPS)
      sameSite: "none",     // use "None" only if frontend is on a different domain with HTTPS
      path: "/",           // must match the path used when setting the cookie
    });

    return res.status(200).json({
      success:true,
      message: "Logged out successfully" });
  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).json({ message: "Server error during logout" });
  }
};


module.exports = { signupUser, loginUser, logoutUser };
