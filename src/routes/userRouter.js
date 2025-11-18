const express = require("express");
const { userBySearch, userInBulk } = require("../controllers/userController");

const router = express.Router();

router.get("",userBySearch);

router.post("/bulk",userInBulk);




module.exports = router;