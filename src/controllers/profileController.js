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

module.exports = {fetchProfile};