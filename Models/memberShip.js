const { default: mongoose } = require("mongoose");

const memberShipSchema = mongoose.Schema({
    title: {
        type: Number,
        require: true,
    },
    price: {
        type: Number,
        require: true,
    },
    gym: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "gym",
        require: true
    }

}, { timestamp: true })

const modelMemberShip = mongoose.model("membership", memberShipSchema);
module.exports = modelMemberShip;