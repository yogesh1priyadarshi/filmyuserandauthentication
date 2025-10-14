require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet"); 
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");
const xss = require("xss-clean");
const morgan = require("morgan");

const { connectMongoDB } = require("./src/configs/MongDBConfigs");

const userProfileRoute=require("./src/routes/userProfileRoute")   //import userprofile route

const PORT = process.env.PORT || 5000;
const app = express();

// middleware for security
// Set secure HTTP headers
app.use(helmet());

// Logging
app.use(morgan("combined"));

// Enable JSON body parsing
app.use(express.json());

// Enable cookie parsing
app.use(cookieParser());

// // Data sanitization against NoSQL injection
// app.use(mongoSanitize());

//app.use(mongoSanitize({ replaceWith: "_" })); // Prevent NoSQL injection

// Data sanitization against XSS
//app.use(xss());

// Rate limiting to prevent brute-force attacks
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
});
app.use(limiter);

// CORS configuration (only allow trusted domains)
app.use(cors({
  origin: ["http://localhost:5173"], 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));


//userProfile router
app.use("/api/profileuser",userProfileRoute)

// Router

app.use("/api/v1", require("./src/routes/apiRouter"));

// Global error handdler

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// connect mongoDB and server start


(async () => {
  try {
    await connectMongoDB();
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.log("Connection to MongoDB failed ❌", err.message);
    process.exit(1); // exit process if DB connection fails
  }
})();
