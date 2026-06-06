import { AllDoctors } from "../assets/AllDoctor";
import apiClient from "./apiClient";

const normalizeDoctor = (doctor) => ({
    ...doctor,
    image: doctor.image || doctor.imageUrl || "",
    address: doctor.address || {
        line1: doctor.addressLine1 || "",
        line2: doctor.addressLine2 || "",
    },
});

export const fallbackDoctors = AllDoctors.map(normalizeDoctor);

const getFallbackDoctors = (speciality = "") =>
    speciality
        ? fallbackDoctors.filter((doctor) => doctor.speciality === speciality)
        : fallbackDoctors;

export const getDoctors = async (speciality = "") => {
    try {
        const res = await apiClient.get("/doctor-applications", {
            params: speciality ? { speciality } : {},
        });

        const doctors = Array.isArray(res.data) ? res.data.map(normalizeDoctor) : [];
        return doctors.length ? doctors : getFallbackDoctors(speciality);
    } catch (error) {
        return getFallbackDoctors(speciality);
    }
};

export const getDoctorById = async (doctorId) => {
    const fallbackDoctor = fallbackDoctors.find((doctor) => doctor._id === doctorId) || null;

    if (doctorId?.startsWith("doc")) {
        return fallbackDoctor;
    }

    try {
        const res = await apiClient.get(`/doctor-applications/${doctorId}`);
        return normalizeDoctor(res.data);
    } catch (error) {
        return fallbackDoctor;
    }
};

export const createDoctorApplication = (data) =>
    apiClient.post("/doctor-applications/apply", data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
