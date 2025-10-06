const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const SALT = Number(process.env.SALT);

const createUser = async (fullName, email, password) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, SALT);

  let baseUsername = email.split("@")[0];
  let username = baseUsername;
  let counter = 1000;

  while (await User.exists({ username })) {
    username = `${baseUsername}${counter++}`;
  }

  const newUser = new User({ fullName ,email, password: hashedPassword,userName:username });
  await newUser.save();
  return newUser;
};

const getUserByEmail = async (email) => {
  return await User.findOne({ email });
};

const checkPassword = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
     const error = new Error("User not found");
    error.statusCode = 400; // attach custom status code
    throw error;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
     const error = new Error("Incorrect Password");
    error.statusCode = 400;
    throw error;
  }

  return user; 
};

const updateUserPassword = async (email, newPassword) => {
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  return await User.findOneAndUpdate(
    { email },
    { password: hashedPassword },
    { new: true }
  );
};

module.exports = {
  createUser,
  getUserByEmail,
  checkPassword,
  updateUserPassword,
};
