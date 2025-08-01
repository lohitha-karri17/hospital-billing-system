// src/context/AppointmentContext.jsx
import React, { createContext, useEffect, useState } from "react";
import { departments, slots, doctorsData } from "../utils/doctorsData";
import { getFromStorage, setToStorage } from "../utils/localStorageUtils";

export const AppointmentContext = createContext();

export const AppointmentProvider = ({ children }) => {
  const [appointments, setAppointments] = useState(() =>
    getFromStorage("appointments", [])
  );
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setToStorage("appointments", appointments);
  }, [appointments]);

  // ✅ Prevent booking same slot for same doctor
  const isSlotAvailable = (doctorId, date, slot) => {
    return !appointments.some(
      (appt) =>
        parseInt(appt.doctorId) === parseInt(doctorId) &&
        appt.date === date &&
        appt.slot === slot
    );
  };

  const addAppointment = (appt) => {
  const doctor =
    doctorsData.find((d) => d.id === parseInt(appt.doctorId)) ||
    doctorsData.find((d) => d.department === appt.department);

  if (!doctor) {
    return { success: false, message: "Doctor not found." };
  }

  if (!isSlotAvailable(doctor.id, appt.date, appt.slot)) {
    return {
      success: false,
      message: "Slot already booked! Please choose another slot."
    };
  }

  const newAppointment = {
    id: Date.now(),
    ...appt,
    doctorId: doctor.id,
    doctor: doctor.name,
    department: doctor.department,
    status: "Booked"
  };

  setAppointments((prev) => [...prev, newAppointment]);

  return {
    success: true,
    message: "Appointment booked successfully!"
  };
};


  const cancelAppointment = (id) => {
    setAppointments((prev) => prev.filter((appt) => appt.id !== id));
  };

  const updateStatus = (id, status) => {
    setAppointments((prev) =>
      prev.map((appt) => (appt.id === id ? { ...appt, status } : appt))
    );
  };

  const login = () => setIsAdmin(true);
  const logout = () => setIsAdmin(false);

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        addAppointment,
        cancelAppointment,
        updateStatus,
        isAdmin,
        login,
        logout,
        departments,
        slots,
        doctors: doctorsData,
        isSlotAvailable
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};
