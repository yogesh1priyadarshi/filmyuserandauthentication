const express = require("express");

const router= express.Router();

router.use("/auth",require("./authRouter"));

router.use("/profile",require("./profileRouter"));

//router.use("/notification",require("../routes"))


module.exports = router;