const jwt = require("jsonwebtoken");

const {  getProfileById } = require("../services/profileService");

 const authCheck = async (req, res, next) => {
  try {
    console.log(req.cookies);
    const token = req.cookies?.filmyJWTToken;
    if (!token) {
      return res.status(401).json({ 
        success:false,
        message: "Unauthorized: No token provided" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const {id} = decoded;
    req.user = await getProfileById(id);
    next();
  } catch (error) {
    console.error("JWT Error:", error.message);
    return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
  }
};

module.exports = {authCheck};
