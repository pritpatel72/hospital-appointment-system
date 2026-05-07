import React, { useEffect, useState } from "react";
import axios from "axios";

function MyAppointments() {
    const [appointments, setAppointments] = useState([]);

    const fetchAppointments = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                return;
            }

            const res = await axios.get(
                "http://localhost:5000/api/appointments/my",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setAppointments(res.data);
        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Error loading appointments");
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    // 🔴 CANCEL FUNCTION
    const handleCancel = async (id) => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.put(
                `http://localhost:5000/api/appointments/cancel/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(res.data.message);

            // refresh list
            fetchAppointments();
        } catch (error) {
            alert(error.response?.data?.message || "Cancel failed");
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">My Appointments</h2>

            {appointments.length === 0 ? (
                <p>No Appointments</p>
            ) : (
                appointments.map((item) => (
                    <div
                        key={item._id}
                        className="border p-4 mb-4 flex justify-between items-center rounded-lg shadow-sm"
                    >
                        {/* LEFT SIDE */}
                        <div>
                            <h3 className="font-semibold">{item.doctorName}</h3>
                            <p>{item.speciality}</p>
                            <p>Date: {item.appointmentDate}</p>
                            <p>Time: {item.appointmentTime}</p>
                            <p>Status: {item.status}</p>
                        </div>

                        {/* RIGHT SIDE RED BUTTON */}
                        <button
                            onClick={() => handleCancel(item._id)}
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                        >
                            Cancel
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default MyAppointments;