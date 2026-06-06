const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
    applyAsDoctor,
    getDoctors,
    getDoctorById,
} = require("../controllers/doctorApplicationController");

router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.post("/apply", upload.single("image"), applyAsDoctor);

module.exports = router;
