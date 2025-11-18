// const redisClient = require("../config/redis.js");
// const { sendMail } = require("./email.service.js");
// const crypto = require("crypto");


 const generateOTP = (length=6) => {
  return (Math.floor(Math.random() * Math.pow(10, length))).toString().padStart(length, "0");
};

 const sendOTPToEmail = async (userId, email) => {
  const otp = generateOTP();
  await redisClient.set(`otp:user:${userId}`, otp, "EX", 300); // 5 min
  await sendMail(email, "Your OTP", `Your code is ${otp}`);
  return otp;
};

 const verifyOTP = async (userId, otp) => {
  const stored = await redisClient.get(`otp:user:${userId}`);
  if (!stored) return false;
  if (stored !== otp) return false;
  await redisClient.del(`otp:user:${userId}`);
  return true;
};

module.exports = {generateOTP,sendOTPToEmail,verifyOTP}
