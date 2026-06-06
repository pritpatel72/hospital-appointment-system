import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createDoctorApplication } from "../services/doctorApi";

function DoctorApply() {
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        speciality: "",
        degree: "",
        experience: "",
        fees: "",
        addressLine1: "",
        addressLine2: "",
        about: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (!image) {
                alert("Please upload doctor photo");
                return;
            }

            setLoading(true);
            const data = new FormData();

            data.append("image", image);

            Object.keys(formData).forEach((key) => {
                data.append(key, formData[key]);
            });

            const res = await createDoctorApplication(data);

            alert(res.data.message);

            setImage(null);
            setFormData({
                name: "",
                email: "",
                phone: "",
                speciality: "",
                degree: "",
                experience: "",
                fees: "",
                addressLine1: "",
                addressLine2: "",
                about: "",
            });
            navigate("/doctors");
        } catch (error) {
            alert(error.response?.data?.message || "Application failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="max-w-3xl mx-auto bg-white border rounded-2xl shadow-sm p-6">
                <h1 className="text-2xl font-semibold text-gray-800">
                    Apply as Doctor
                </h1>

                <p className="text-gray-500 mt-1 mb-6">
                    Submit your details to join our doctor listing.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                    <div className="md:col-span-2">
                        <p className="text-sm text-gray-600 mb-2">Upload Doctor Photo</p>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="w-full border p-3 rounded"
                        />
                    </div>

                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded"
                        placeholder="Doctor Name"
                    />

                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded"
                        placeholder="Email"
                    />

                    <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded"
                        placeholder="Phone Number"
                    />

                    <input
                        name="speciality"
                        value={formData.speciality}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded"
                        placeholder="Speciality"
                    />

                    <input
                        name="degree"
                        value={formData.degree}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded"
                        placeholder="Degree"
                    />

                    <input
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded"
                        placeholder="Experience"
                    />

                    <input
                        name="fees"
                        value={formData.fees}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded"
                        placeholder="Consultation Fees"
                    />

                    <input
                        name="addressLine1"
                        value={formData.addressLine1}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded"
                        placeholder="Address Line 1"
                    />

                    <input
                        name="addressLine2"
                        value={formData.addressLine2}
                        onChange={handleChange}
                        className="border p-3 rounded"
                        placeholder="Address Line 2"
                    />

                    <textarea
                        name="about"
                        value={formData.about}
                        onChange={handleChange}
                        required
                        className="border p-3 rounded md:col-span-2"
                        placeholder="About Doctor"
                        rows="4"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="md:col-span-2 bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 disabled:bg-blue-300 transition"
                    >
                        {loading ? "Submitting..." : "Submit Application"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default DoctorApply;
