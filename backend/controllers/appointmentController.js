const Appointment = require("../models/Appointment");

const createAppointment = async (req, res) => {
    try {
        const { doctorId, doctorName, speciality, appointmentDate, appointmentTime } = req.body;

        if (!doctorId || !doctorName || !speciality || !appointmentDate || !appointmentTime) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const appointment = await Appointment.create({
            userId: req.user,
            doctorId,
            doctorName,
            speciality,
            appointmentDate,
            appointmentTime,
            status: "Booked",
        });

        res.status(201).json({
            message: "Appointment booked successfully",
            appointment,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ userId: req.user }).sort({
            createdAt: -1,
        });

        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }

        if (appointment.userId.toString() !== req.user) {
            return res.status(401).json({ message: "Not authorized" });
        }

        appointment.status = "Cancelled";
        await appointment.save();

        res.json({ message: "Appointment cancelled successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createAppointment,
    getMyAppointments,
    cancelAppointment,
};