const Gym = require("../Models/gym");
const jwt = require("jsonwebtoken");

const auth = async (req, res, next) => {
    try {
        const token = req.cookies.cookie_Token;
        if (!token) {
            return res.status(401).json({ err: "No token, authorization denied" });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.gym = await Gym.findById(decode.gym_id).select("-password");

        if (!req.gym) {
            return res.status(401).json({ err: "User not found" });
        }

        next();
    } catch (err) {
        return res.status(401).json({ err: "Token is not valid" });
    }
};

module.exports = auth;
