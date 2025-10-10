const express = require("express");
const { fetchProfile } = require("../controllers/profileController");
const { authCheck } = require("../middleWare/authMiddleWare");

const router = express.Router();

router.get("/fetch",authCheck,fetchProfile);


module.exports = router;