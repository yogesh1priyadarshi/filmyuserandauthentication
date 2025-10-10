const User = require("../models/userModel");

const getProfileByEmail = async (email) => {
  return await User.findOne({ email });
};

const getProfileById = async(_id) =>{
    return await User.findById(_id);
}

module.exports = {
    getProfileByEmail,
    getProfileById,
};