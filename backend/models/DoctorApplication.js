const mongoose = require("mongoose");

const doctorApplicationSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
            required: true,
        },
        speciality: {
            type: String,
            required: true,
        },
        degree: {
            type: String,
            required: true,
        },
        experience: {
            type: String,
            required: true,
        },
        fees: {
            type: Number,
            required: true,
        },
        addressLine1: {
            type: String,
            required: true,
        },
        addressLine2: {
            type: String,
        },
        address: {
            line1: {
                type: String,
                required: true,
            },
            line2: {
                type: String,
                default: "",
            },
        },
        about: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            default: "Pending",
        },
        image: {
            type: String,
        },
        imageUrl: {
            type: String,
        },
        imagePath: {
            type: String,
        },
        imageFileId: {
            type: String,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("DoctorApplication", doctorApplicationSchema);
