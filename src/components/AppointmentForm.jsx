import React from "react";

const AppointmentForm = ({
  formData,
  onChange,
  onSubmit,
  departments,
  slots,
  filteredDoctors
}) => {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 max-w-xl mx-auto bg-white p-6 rounded shadow-md"
    >
      {/* Name */}
      <div className="flex items-center gap-4">
        <label className="w-32 font-medium">Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={onChange}
          className="border border-gray-300 rounded px-3 py-1 w-full"
          required
        />
      </div>

      {/* Age */}
      <div className="flex items-center gap-4">
        <label className="w-32 font-medium">Age:</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={onChange}
          className="border border-gray-300 rounded px-3 py-1 w-full"
          required
        />
      </div>

      {/* Gender */}
      <div className="flex items-center gap-4">
        <label className="w-32 font-medium">Gender:</label>
        <div className="flex gap-4">
          {["Male", "Female", "Other"].map((gender) => (
            <label key={gender}>
              <input
                type="radio"
                name="gender"
                value={gender}
                checked={formData.gender === gender}
                onChange={onChange}
                className="mr-1"
                required
              />
              {gender}
            </label>
          ))}
        </div>
      </div>

      {/* Department */}
      <div className="flex items-center gap-4">
        <label className="w-32 font-medium">Department:</label>
        <select
          name="department"
          value={formData.department}
          onChange={onChange}
          className="border border-gray-300 rounded px-3 py-1 w-full"
          required
        >
          <option value="">Select</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Doctor (visible only if department is selected) */}
      {formData.department && (
        <div className="flex items-center gap-4">
          <label className="w-32 font-medium">Doctor:</label>
          <select
            name="doctorId"
            value={formData.doctorId}
            onChange={onChange}
            className="border border-gray-300 rounded px-3 py-1 w-full"
            required
          >
            <option value="">Select</option>
            {filteredDoctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Date */}
      <div className="flex items-center gap-4">
        <label className="w-32 font-medium">Date:</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={onChange}
          className="border border-gray-300 rounded px-3 py-1 w-full"
          required
        />
      </div>

      {/* Slot */}
      <div className="flex items-center gap-4">
        <label className="w-32 font-medium">Slot:</label>
        <select
          name="slot"
          value={formData.slot}
          onChange={onChange}
          className="border border-gray-300 rounded px-3 py-1 w-full"
          required
        >
          <option value="">Select</option>
          {slots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </div>

      {/* Submit */}
      <div className="text-center mt-6">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
        >
          Book Appointment
        </button>
      </div>
    </form>
  );
};

export default AppointmentForm;
