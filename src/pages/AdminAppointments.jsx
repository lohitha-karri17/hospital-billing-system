import React, { useContext, useState } from "react";
import AppointmentList from "../components/AppointmentList";
import AdminToolbar from "../components/AdminToolbar";
import { AppointmentContext } from "../context/AppointmentContext";

const AdminAppointments = () => {
  const {
    appointments=[],
    updateStatus,
    departments,
    doctors,
  } = useContext(AppointmentContext);

  const [selectedDept, setSelectedDept] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");

  const filtered = appointments.filter((appt) => {
    return (
      (!selectedDept || appt.department === selectedDept) &&
      (!selectedDoctor || appt.doctor === selectedDoctor)
    );
  });

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Admin - All Appointments</h2>
      <AdminToolbar
        department={selectedDept}
        setDepartment={setSelectedDept}
        doctor={selectedDoctor}
        setDoctor={setSelectedDoctor}
        departments={departments}
        doctors={[...new Set(doctors.map((d) => d.name))]}
      />
      <AppointmentList
        appointments={filtered}
        onStatusChange={updateStatus}
        isAdmin={true}
      />
    </div>
  );
};

export default AdminAppointments;