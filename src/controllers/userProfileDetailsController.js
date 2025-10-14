const User = require("../models/userModel")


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
    if(req.file){
        updatedata.profileImages=req.file.path
    }

    const updateduser=await User.findByIdAndUpdate(req.user.id,
        {$set:updatedata},
        {new:true},
    ).select("-password")
    res.json(updateduser)
    }catch(e){
        res.status(500).json({message:e.message})
    }
}
module.exports={getUserprofile,updatingUserProfile}