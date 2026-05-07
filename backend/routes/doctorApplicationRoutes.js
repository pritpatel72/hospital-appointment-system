const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
    applyAsDoctor,
} = require("../controllers/doctorApplicationController");

router.post("/apply", upload.single("image"), applyAsDoctor);

module.exports = router;