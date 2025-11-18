const express = require("express");
const { fetchProfile, getUserprofile, updatingUserProfile, togglePrivateAccount, fetchAllProfile } = require("../controllers/profileController");
const { authCheck } = require("../middleWare/authMiddleWare");
const upload=require("../middleWare/uploadCloud");
const userModel = require("../models/userModel");


const router = express.Router();

router.get("/fetchAll",fetchAllProfile);

router.get("/fetch",authCheck,fetchProfile);

router.get("/fulldetails",authCheck,getUserprofile)

router.put("/update",authCheck,updatingUserProfile)

router.patch("/togglePrivateAccount", authCheck, togglePrivateAccount);


// Handle profile upload
router.post("/upload-profile",authCheck, upload.single("profile"), async(req, res) => {
    try{
        if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  console.log("Cloudinary upload result:", req.file);
  // Cloudinary gives you a secure URL directly
  const imageUrl = req.file.path || req.file.secure_url;
  const id = req.user._id;
  const user = await userModel.findById(id);
  user.profileImage=imageUrl;
  await user.save();
  return res.status(200).json({
    success:true,
    message: "Profile photo uploaded successfully",
    imageUrl,
  });
    }catch(err){
      console.log(err.message);
      return res.status(err.statusCode || 500).json({
      success: false,
      message: err.message || "Something Went Wrong",
    });
        }
});



module.exports = router;