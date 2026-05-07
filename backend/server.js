const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());


app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/doctor-applications", require("./routes/doctorApplicationRoutes"));

app.get("/", (req, res) => {
    res.send("Backend is working");
});

app.listen(5000, () => {
    console.log("Server started on port 5000");
});