const express = require("express")
const router = express.Router();
const MemberController = require("../Controllers/member")
const auth = require("../Auth/auth")


router.get("/allMember", auth, MemberController.getAllMember)


module.exports = router