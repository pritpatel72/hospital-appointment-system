const DoctorApplication = require("../models/DoctorApplication");
const { toFile } = require("@imagekit/nodejs");
const { imagekit, buildImageUrl } = require("../config/imagekit");

const doctorCardTransformation = [
    {
        width: 400,
        height: 320,
        crop: "maintain_ratio",
        quality: 80,
        format: "webp",
    },
];

const normalizeDoctor = (doctor) => {
    const data = doctor.toObject ? doctor.toObject() : doctor;

    return {
        ...data,
        image: data.image || data.imageUrl || "",
        imageUrl: data.imageUrl || data.image || "",
        address: data.address || {
            line1: data.addressLine1 || "",
            line2: data.addressLine2 || "",
        },
    };
};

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

        if (!req.file) {
            return res.status(400).json({ message: "Doctor image is required" });
        }

        if (!process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
            return res.status(500).json({ message: "ImageKit is not configured" });
        }

        const uploadedImage = await imagekit.files.upload({
            file: await toFile(req.file.buffer, req.file.originalname),
            fileName: `${Date.now()}-${req.file.originalname}`,
            folder: "/hospital-doctors",
            useUniqueFileName: true,
            tags: ["doctor", "hospital-appointment"],
        });

        const imageUrl = uploadedImage.filePath
            ? buildImageUrl(uploadedImage.filePath, doctorCardTransformation)
            : uploadedImage.url;

        const application = await DoctorApplication.create({
            name,
            email,
            phone,
            image: imageUrl,
            imageUrl,
            imagePath: uploadedImage.filePath || "",
            imageFileId: uploadedImage.fileId || "",
            speciality,
            degree,
            experience,
            fees,
            addressLine1,
            addressLine2,
            address: {
                line1: addressLine1,
                line2: addressLine2 || "",
            },
            about,
        });

        res.status(201).json({
            message: "Doctor application submitted successfully",
            application: normalizeDoctor(application),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getDoctors = async (req, res) => {
    try {
        const { speciality } = req.query;
        const filter = speciality ? { speciality } : {};
        const doctors = await DoctorApplication.find(filter).sort({ createdAt: -1 });

        res.status(200).json(doctors.map(normalizeDoctor));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getDoctorById = async (req, res) => {
    try {
        const doctor = await DoctorApplication.findById(req.params.id);

        if (!doctor) {
            return res.status(404).json({ message: "Doctor not found" });
        }

        res.status(200).json(normalizeDoctor(doctor));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    applyAsDoctor,
    getDoctors,
    getDoctorById,
};
