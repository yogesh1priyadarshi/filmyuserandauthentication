const express = require("express");
const ctrl = require("../controllers/settings.controller.js");
//const rateLimiter = require("../middleware/rateLimiter.middleware.js");
const { authCheck } = require("../middleWare/authMiddleWare.js");

const router = express.Router();

router.use(authCheck); // protect all routes below

router.get("/", ctrl.getSettings); // GET /api/settings/ (user from token)
router.patch("/", ctrl.patchSetting); // PATCH /api/settings/
router.post("/blocked", ctrl.addBlockedUser);
router.delete("/blocked/:blockedUserId", ctrl.removeBlockedUser);


//router.post("/2fa/enable", rateLimiter(5, 60*1000), ctrl.enable2FA); // limit calls
//router.post("/2fa/verify", rateLimiter(10, 60*1000), ctrl.verify2FA);

module.exports = router
