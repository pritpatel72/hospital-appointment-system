const fs = require("fs");
const path = require("path");
const vm = require("vm");
require("dotenv").config();

const mongoose = require("mongoose");
const { toFile } = require("@imagekit/nodejs");
const DoctorApplication = require("../models/DoctorApplication");
const { imagekit, buildImageUrl } = require("../config/imagekit");

const projectRoot = path.resolve(__dirname, "..", "..");
const assetsDir = path.join(projectRoot, "src", "assets");
const doctorsFile = path.join(assetsDir, "AllDoctor.js");

const doctorCardTransformation = [
    {
        width: 400,
        height: 320,
        crop: "maintain_ratio",
        quality: 80,
        format: "webp",
    },
];

const slugify = (value) =>
    value
        .toLowerCase()
        .replace(/dr\./g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

const getDoctorsFromFrontendAssets = () => {
    const source = fs.readFileSync(doctorsFile, "utf8");
    const transformed = source
        .replace(
            /import\s+(doc\d+)\s+from\s+'(.+?)'/g,
            (_, variableName, assetPath) =>
                `const ${variableName} = ${JSON.stringify(path.join(assetsDir, assetPath))}`
        )
        .replace("export const AllDoctors =", "const AllDoctors =");

    return vm.runInNewContext(`${transformed}; AllDoctors;`);
};

const uploadDoctorImage = async (doctor) => {
    const slug = slugify(doctor.name);
    const extension = path.extname(doctor.image) || ".jpg";
    const fileName = `${slug}${extension}`;

    const uploadedImage = await imagekit.files.upload({
        file: await toFile(fs.createReadStream(doctor.image), fileName),
        fileName,
        folder: "/hospital-doctors/seed",
        useUniqueFileName: false,
        overwriteFile: true,
        tags: ["doctor", "hospital-appointment", "seed"],
    });

    const imageUrl = uploadedImage.filePath
        ? buildImageUrl(uploadedImage.filePath, doctorCardTransformation)
        : uploadedImage.url;

    return {
        image: imageUrl,
        imageUrl,
        imagePath: uploadedImage.filePath || "",
        imageFileId: uploadedImage.fileId || "",
    };
};

const seedDoctors = async () => {
    await mongoose.connect(process.env.MONGO_URI);

    const doctors = getDoctorsFromFrontendAssets();

    for (const [index, doctor] of doctors.entries()) {
        const slug = slugify(doctor.name);
        const email = `${slug}@hospital.local`;
        const existingDoctor = await DoctorApplication.findOne({ email });
        const imageFields = existingDoctor?.imageFileId
            ? {
                  image: existingDoctor.image,
                  imageUrl: existingDoctor.imageUrl,
                  imagePath: existingDoctor.imagePath,
                  imageFileId: existingDoctor.imageFileId,
              }
            : await uploadDoctorImage(doctor);

        await DoctorApplication.findOneAndUpdate(
            { email },
            {
                name: doctor.name,
                email,
                phone: `90000000${String(index + 1).padStart(2, "0")}`,
                speciality: doctor.speciality,
                degree: doctor.degree,
                experience: doctor.experience,
                fees: doctor.fees,
                addressLine1: doctor.address?.line1 || "",
                addressLine2: doctor.address?.line2 || "",
                address: {
                    line1: doctor.address?.line1 || "",
                    line2: doctor.address?.line2 || "",
                },
                about: doctor.about,
                status: "Approved",
                ...imageFields,
            },
            { upsert: true, returnDocument: "after" }
        );

        console.log(`Seeded ${doctor.name}`);
    }

    await mongoose.disconnect();
    console.log(`Seeded ${doctors.length} doctors`);
};

seedDoctors().catch(async (error) => {
    console.error(error.message);
    await mongoose.disconnect();
    process.exit(1);
});
