const Member = require("../Models/member")


exports.getAllMember = async (req, res) => {
    try {
        const { skip, limit } = req.query;

    } catch (err) {
        res.status(500).json({ err: "allmember server error", error: err.message });
    }
}