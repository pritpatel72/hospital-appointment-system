const DoctorApplication = require("../models/DoctorApplication");

const applyAsDoctor = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            speciality,
            degree,
            experience,
            fees,
            addressLine1,
            addressLine2,
            about,
        } = req.body;

        if (
            !name ||
            !email ||
            !phone ||
            !speciality ||
            !degree ||
            !experience ||
            !fees ||
            !addressLine1 ||
            !about
        ) {
            return res.status(400).json({ message: "All required fields are needed" });
        }

        const image = req.file ? req.file.filename : "";

        const application = await DoctorApplication.create({
            name,
            email,
            phone,
            image,
            speciality,
            degree,
            experience,
            fees,
            addressLine1,
            addressLine2,
            about,
        });

        res.status(201).json({
            message: "Doctor application submitted successfully",
            application,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    applyAsDoctor,
};