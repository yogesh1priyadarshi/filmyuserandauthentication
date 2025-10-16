const User = require("../models/userModel");

const getProfileByEmail = async (email) => {
  return await User.findOne({ email });
};

const getProfileById = async (_id) => {
  const user = await User.findById(_id).select("_id fullName email userName profileImage");
  return user;
};


module.exports = {
    getProfileByEmail,
    getProfileById,
};