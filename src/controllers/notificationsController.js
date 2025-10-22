const User = require("../models/userModel");

const toggleNotifications = async(req , res)=>{
    try{
        const id = req.user._id;
        const user = await User.findById(id);

        user.notificationSettings.enabled = !user.notificationSettings.enabled;
        await user.save();

        return res.status(200).json({
        success:true,
        message:"toggle private account",
        data:user
    })
    }catch(err){
         res.status(500).json({
            success:false,
            message:e.message
        })
    }
}