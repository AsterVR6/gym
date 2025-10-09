const express = require("express")
const membershipController = require("../Controllers/membership")
const router = express.Router();
const auth = require("../Auth/auth")

router.post("/add-membership", auth, membershipController.addMembership)
router.get("/get-membership", auth, membershipController.getMembership)

module.exports = router