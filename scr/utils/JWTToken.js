const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

const generateJWTToken = (user) => {
  const payload = { id: user._id }; 
  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: "1d", // token expires in 1 day
  });

  return token;
};

module.exports ={generateJWTToken};