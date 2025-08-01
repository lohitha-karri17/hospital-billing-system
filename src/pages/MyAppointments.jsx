import React, { useContext, useState } from "react";
import AppointmentList from "../components/AppointmentList";
import Modal from "../components/Modal";
import { AppointmentContext } from "../context/AppointmentContext";

const MyAppointments = () => {
  const { appointments, cancelAppointment } = useContext(AppointmentContext);
  const [selectedId, setSelectedId] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const handleCancel = (id) => {
    setSelectedId(id);
    setModalOpen(true);
  };

  const confirmCancel = () => {
    cancelAppointment(selectedId);
    setModalOpen(false);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">My Appointments</h2>
      <AppointmentList appointments={appointments} onCancel={handleCancel} />
      <Modal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={confirmCancel}
        message="Are you sure you want to cancel this appointment?"
      />
    </div>
  );
};

export default MyAppointments;