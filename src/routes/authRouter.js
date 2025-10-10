const express = require("express");
const { signupUser, loginUser, logoutUser } = require("../controllers/authController");

const route = express.Router();


route.post("/signup",signupUser);

route.post("/login",loginUser);

route.post("/logout",logoutUser );



module.exports = route;