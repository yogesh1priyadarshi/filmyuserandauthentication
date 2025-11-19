const UserSettings = require("../models/userSettingsModel.js");
const mongoose = require("mongoose");
const { sendEmailOTP, generateOTP } = require("../services/twofa.service.js");


 const getSettings = async (req, res, next) => {
  try {
    const userId = req.user.id;
    console.log("userId ", userId);
    let settings = await UserSettings.findOne({ userId });
    if (!settings) {
      // create default if absent
      settings = await UserSettings.create({ userId });
    }
   return res.json(settings);
  } catch (err) {
    console.log("error ",err);
    next(err);
  }
};

// Generic patch: accepts { path: "privacy.visibility", value: "friends" }
 const patchSetting = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { path, value } = req.body;
    if (!path) return res.status(400).json({ message: "Missing path" });

    // Validate allowed paths if needed
    const allowedRoot = ["privacy.visibility","privacy.twoFactorAuth","notifications.push","notifications.email","app.theme","app.language"];
    // optionally allow pattern matching
     if (!allowedRoot.includes(path)) return res.status(403).json({ message: "Not allowed" });

    const update = { $set: { [path]: value } };
    const updated = await UserSettings.findOneAndUpdate({ userId }, update, { new: true, upsert: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};


 const addBlockedUser = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { blockedUserId } = req.body;
    if (!mongoose.Types.ObjectId.isValid(blockedUserId)) return res.status(400).json({ message: "Invalid id" });

    const updated = await UserSettings.findOneAndUpdate(
      { userId },
      { $addToSet: { blockedUsers: blockedUserId } },
      { new: true, upsert: true }
    );
    res.json(updated);
  } catch (err) {
    next(err);
  }
};



 const removeBlockedUser = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { blockedUserId } = req.params;
    const updated = await UserSettings.findOneAndUpdate(
      { userId },
      { $pull: { blockedUsers: blockedUserId } },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// Enable 2FA - send OTP to email or phone
 const enable2FA = async (req, res, next) => {
  try {
    const userId = req.user._id;
    // generate OTP and store a temporary token/state somewhere: DB or cache (Redis)
    const otp = generateOTP();
    // store OTP in DB with short TTL or in Redis keyed by userId
    // example simple approach: push to separate collection or add to settings.security.pendingOTP (not recommended long-term)
    // Use service to email or sms
    await sendEmailOTP(req.user.email, otp);
    // mark a pending field (use Redis in prod)
    await UserSettings.findOneAndUpdate({ userId }, { $set: { "security.pending2faOtp": otp } }, { upsert: true });
    res.json({ success: true, message: "OTP sent" });
  } catch (err) {
    next(err);
  }
};

 const verify2FA = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { otp } = req.body;
    const s = await UserSettings.findOne({ userId });
    if (!s || s.security.pending2faOtp !== otp) return res.status(400).json({ message: "Invalid OTP" });

    // mark 2fa enabled and clear pending
    s.privacy.twoFactorAuth = true;
    s.security.verifiedEmail = true; // or separate
    s.security.pending2faOtp = undefined;
    await s.save();
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};

module.exports = {patchSetting,addBlockedUser,removeBlockedUser,enable2FA,verify2FA,getSettings}
