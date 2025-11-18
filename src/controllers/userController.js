const User = require("../models/userModel"); 

const userBySearch = async (req, res) => {
  try {
    const { search } = req.query;

    if (!search || search.trim() === "") {
      return res.status(400).json({ 
        success: false, 
        message: "Search query is required" 
      });
    }

    const regex = new RegExp(search, "i"); // i = case insensitive

    const users = await User.find({
      $or: [
        { name: regex },
        { userName: regex }
      ]
    })
    .select("-password -__v");    // hide confidential fields

    return res.status(200).json({
      success: true,
      users,
    });

  } catch (err) {
    console.error("Search error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const userInBulk = async (req, res) => {
  try {
     console.log("request body",req.body);
    const { ids } = req.body;
   

    const users = await User.find({ _id: { $in: ids } })
      .select("fullName userName profileImage")
      .lean();

    return res.json({ users });

  } catch (err) {
    console.log("error",err);
    return res.status(500).json({ message: "Error fetching users" });
  }
}


module.exports = { userBySearch, userInBulk };
