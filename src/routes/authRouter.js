const express = require("express");
const { signupUser, loginUser } = require("../controllers/authController");

const route = express.Router();


route.post("/signup",signupUser);

route.post("/login",loginUser);



module.exports = route;