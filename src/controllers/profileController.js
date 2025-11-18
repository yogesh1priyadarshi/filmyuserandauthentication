
const User = require("../models/userModel")

const fetchProfile = async(req, res)=>{
    try{
        return res.status(200).json({
            success:true,
            message:"profile fetched",
            data:req.user
        })


    }catch(err){
          console.error(" profile fetch error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      message: err.message || "Something Went Wrong",
    });

    }

}
// fetch all user
const fetchAllProfile = async(req, res)=>{
    try{
        const users = await User.find();
        return res.status(200).json({
            success:true,
            message:"profile fetched",
            data:users
        })
    }catch(err){
          console.error(" profile fetch error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      message: err.message || "Something Went Wrong",
    });

    }

}
//Get user profile details

const getUserprofile = async (req, res) => {

    try {
        const userdetails = await User.findById(req.user.id).select("- password")
        if (!userdetails) return res.status(404).json({ message: "User Not Found" })
        res.json({ userdetails })
    }catch(e){
        return res.status(500).json({message:e.message})
    } 
}

//put updating exitsing user details like about, phone number, gender etc...
const updatingUserProfile=async (req,res)=>{
    
    //destructuring fields from req body
    try{

    const {fullName,userName,dob,gender,about,phoneNumber}=req.body

    const updatedata={fullName,userName,dob,gender,about,phoneNumber}

    const updateduser=await User.findByIdAndUpdate(req.user._id,
        {$set:updatedata},
        {new:true},
    ).select("-password")
    return res.status(200).json({
        success:true,
        message:"update profile",
        data:updateduser
    })
    }catch(e){
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
}

const togglePrivateAccount = async (req,res)=>{
    try{
        const user = await User.findByIdAndUpdate(
    req.user._id,
    { isPrivate: req.body.isPrivate },
    { new: true }
  );
   return res.status(200).json({
        success:true,
        message:"toggle private account",
        data:user
    })
    }catch(e){
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
}

module.exports={getUserprofile,updatingUserProfile,fetchProfile,togglePrivateAccount,fetchAllProfile}


