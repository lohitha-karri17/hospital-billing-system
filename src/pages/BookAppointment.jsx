import React, { useContext, useState } from "react";
import AppointmentForm from "../components/AppointmentForm";
import { AppointmentContext } from "../context/AppointmentContext";

const BookAppointment = () => {
  const { addAppointment, departments, slots, doctors } = useContext(AppointmentContext);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    department: "",
    doctorId: "",
    date: "",
    slot: ""
  });

  const [message, setMessage] = useState("");         // ✅ Added
  const [messageType, setMessageType] = useState(""); // ✅ Added

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "department" ? { doctorId: "" } : {})
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = addAppointment(formData);

    setMessage(result.message);
    setMessageType(result.success ? "success" : "error");

    if (result.success) {
      setFormData({
        name: "",
        age: "",
        gender: "",
        department: "",
        doctorId: "",
        date: "",
        slot: ""
      });
    }

    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 3000);
  };

  const filteredDoctors = formData.department
    ? doctors.filter((doc) => doc.department === formData.department)
    : [];

  return (
    <div className="max-w-2xl mx-auto mt-8">
      <h2 className="text-xl font-bold mb-4 text-center">Book an Appointment</h2>

      {/* ✅ Message Box */}
      {message && (
        <div
          className={`mb-4 text-center py-2 rounded ${
            messageType === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      <AppointmentForm
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        departments={departments}
        slots={slots}
        filteredDoctors={filteredDoctors}
      />
    </div>
  );
};

export default BookAppointment;
