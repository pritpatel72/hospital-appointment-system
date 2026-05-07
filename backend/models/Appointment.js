const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        doctorId: {
            type: String,
            required: true,
        },
        doctorName: {
            type: String,
            required: true,
        },
        speciality: {
            type: String,
            required: true,
        },
        appointmentDate: {
            type: String,
            required: true,
        },
        appointmentTime: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            default: "Booked",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);