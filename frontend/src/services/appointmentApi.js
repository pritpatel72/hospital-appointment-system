import apiClient from "./apiClient";

export const bookAppointment = (appointmentData) =>
    apiClient.post("/appointments/book", appointmentData);

export const getMyAppointments = () => apiClient.get("/appointments/my");

export const cancelAppointment = (appointmentId) =>
    apiClient.put(`/appointments/cancel/${appointmentId}`);
