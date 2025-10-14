const express=require("express")
const router=express.Router()
const {authCheck}=require("../middleWare/authMiddleWare")
const upload=require("../middleWare/uploadCloud")

const {getUserprofile,updatingUserProfile}=require("../controllers/userProfileDetailsController")

router.get("/profilefulldetails",authCheck,getUserprofile)
router.put("/profiledetails/update",authCheck,upload.single("profileImage"),updatingUserProfile)

module.exports=router