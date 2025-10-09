const Gym = require("../Models/gym");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
require("dotenv").config();
const jwt = require('jsonwebtoken')


// ====== Register ====== //
exports.register = async (req, res) => {
    try {
        const { userName, password, email } = req.body;
        const isExist = await Gym.findOne({ userName });

        if (isExist) {
            return res.status(400).json({ error: "Username already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newGym = new Gym({ userName, password: hashedPassword, email });
        await newGym.save();

        res.status(201).json({
            message: "User Registered Successfully",
            success: true,
            data: newGym
        });
    } catch (err) {
        res.status(500).json({ err: "Register server error", error: err.message });
    }
};

const cookieOptions = {
    httpOnly: true,
    secure: false,
    sameSite: "lax"
}

// ====== Login ====== //
exports.login = async (req, res) => {
    try {
        const { userName, password } = req.body;
        const gym = await Gym.findOne({ userName });

        if (gym && await bcrypt.compare(password, gym.password)) {
            const token = jwt.sign({ gym_id: gym._id }, process.env.JWT_SECRET_KEY)
            res.cookie("cookie_Token", token, cookieOptions)
            res.json({ message: "Logged in Successfully", success: true, gym });
        } else {
            res.status(400).json({ error: "Invalid credentials" });
        }
    } catch (err) {
        res.status(500).json({ err: "Login server error", error: err.message });
    }
};

// ====== Forgot Password (Send OTP) ====== //
// ===== Send OTP =====
exports.sendOtp = async (req, res) => {
    try {
        const { email } = req.body;
        const gym = await Gym.findOne({ email });
        if (!gym) return res.status(400).json({ error: "Gym not found" });

        const token = (Math.floor(100000 + Math.random() * 900000)).toString(); // 6 digit string

        gym.resetPasswordToken = token;
        gym.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
        await gym.save();

        console.log("Saved OTP:", gym.resetPasswordToken, "Expires:", gym.resetPasswordExpires);

        // send email...
        res.status(200).json({ message: "OTP sent", otp: token }); // testing only
    } catch (err) {
        res.status(500).json({ err: "OTP server error", errorMsg: err.message });
    }
};

// ===== Check OTP =====
exports.checkOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) return res.status(400).json({ error: "Email and OTP are required" });

        const gym = await Gym.findOne({
            email: email,
            resetPasswordToken: otp,
            resetPasswordExpires: { $gt: new Date() }
        });

        if (!gym) return res.status(400).json({ error: "OTP is invalid or expired" });

        // Clear OTP

        await gym.save();

        res.status(200).json({ message: "OTP verified successfully" });
    } catch (err) {
        res.status(500).json({ err: "checkOtp server error", error: err.message });
    }
};
exports.resetPassword = async (req, res) => {
    try {
        const { email, newPassword } = req.body;
        const gym = await Gym.findOne({ email })


        if (!gym) return res.status(400).json({ error: "some techaniacl issue" });
        const hashedPassword = await bcrypt.hash(newPassword, 10)
        gym.password = hashedPassword
        gym.resetPasswordToken = undefined
        gym.resetPasswordExpires = undefined
        await gym.save();
        res.status(200).json({ message: "password reset successfully" });


    } catch (err) {
        res.status(500).json({ err: "reset Password server error", error: err.message });
    }
};

exports.logout = async (req, res) => {
    res.clearCookie("cookie_token", cookieOptions).json({ message: "logout successfully" })
}
