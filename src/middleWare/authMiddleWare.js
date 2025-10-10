const jwt = require("jsonwebtoken");

const { getProfileByEmail, getProfileById } = require("../services/profileService");

 const authCheck = async (req, res, next) => {
  try {
    const token = req.cookies?.filmyJWTToken;
    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decoded here",decoded);
    const {id} = decoded;
    getProfileByEmail
    req.user = await getProfileById(id);
    next();
  } catch (error) {
    console.error("JWT Error:", error.message);
    return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
  }
};

module.exports = {authCheck};
