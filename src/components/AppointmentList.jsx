import React from "react";

const AppointmentList = ({
  appointments = [],
  onCancel,
  onStatusChange,
  isAdmin = false
}) => {
  if (appointments.length === 0)
    return <p className="text-center">No appointments found.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Department</th>
            <th className="border px-4 py-2">Doctor</th>
            <th className="border px-4 py-2">Date</th>
            <th className="border px-4 py-2">Slot</th>
            <th className="border px-4 py-2">Status</th>
            {isAdmin ? <th className="border px-4 py-2">Update Status</th> : <th className="border px-4 py-2">Action</th>}
          </tr>
        </thead>
        <tbody>
          {appointments.map((appt) => (
            <tr key={appt.id} className="text-center">
              <td className="border px-4 py-2">{appt.name}</td>
              <td className="border px-4 py-2">{appt.department}</td>
              <td className="border px-4 py-2">{appt.doctor}</td>
              <td className="border px-4 py-2">{appt.date}</td>
              <td className="border px-4 py-2">{appt.slot}</td>
             <td className="border px-4 py-2">
  <span
    className={`px-2 py-1 rounded text-white text-sm ${
      appt.status === "Booked"
        ? "bg-blue-600"
        : appt.status === "Completed"
        ? "bg-green-600"
        : "bg-gray-500"
    }`}
  >
    {appt.status}
  </span>
</td>
<td className="border px-4 py-2">
  {isAdmin ? (
    <select
      value={appt.status}
      onChange={(e) => onStatusChange(appt.id, e.target.value)}
      className="border rounded px-2 py-1"
    >
      <option value="Booked">Booked</option>
      <option value="Completed">Completed</option>
      <option value="No-show">No-show</option>
    </select>
  ) : appt.status === "Completed" ? (
    <span className="text-green-600 text-xl">✅</span>
  ) : (
    <button
      onClick={() => onCancel(appt.id)}
      className="bg-red-500 text-white px-3 py-1 rounded"
    >
      Cancel
    </button>
  )}
</td>


              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentList;
