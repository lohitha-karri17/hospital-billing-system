import React from "react";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="border p-4 rounded shadow hover:shadow-md transition">
      <h3 className="text-lg font-semibold">{doctor.name}</h3>
      <p className="text-sm text-gray-600">Department: {doctor.department}</p>
      <p className="text-sm text-gray-600">Experience: {doctor.experience} years</p>
      <p className="text-sm">Slots: 10:00 AM – 04:00 PM</p>


    </div>
  );
};

export default DoctorCard;