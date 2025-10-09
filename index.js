const express = require('express')
const app = express();
require("dotenv").config();
const PORT = process.env.PORT
const cookieParser = require('cookie-parser')


app.use(cookieParser())
app.use(express.json())
require("./DbConnection/conn.js")
const GymRoutes = require("./Routes/gym")
const membershipRoutes = require("./Routes/membership.js")
const MemberRoutes = require("./Routes/member.js")


app.use("/auth", GymRoutes)
app.use("/plans", membershipRoutes)
app.use("/members", MemberRoutes)


app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})