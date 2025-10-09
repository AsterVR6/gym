const { default: mongoose } = require("mongoose")

const memberSchema = mongoose.Schema({
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    address: { type: String },
    membership: { type: mongoose.Schema.Types.ObjectId, ref: "membership", required: true },
    gym: { type: mongoose.Schema.Types.ObjectId, ref: "gym", required: true },
    profilePic: { type: String, required: true },
    status: { type: String, default: "Active" },
    lastPayment: { type: Date, default: Date.now },
    nextBillDate: { type: Date, required: true },
}, { timestamps: true });

const membermodel = mongoose.model("member", memberSchema);
module.exports = membermodel;
