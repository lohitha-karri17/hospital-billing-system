import React, { useContext, useState } from "react";
import DoctorCard from "../components/DoctorCard";
import FilterBar from "../components/FilterBar";
import { AppointmentContext } from "../context/AppointmentContext";

const DoctorList = () => {
  const { doctors } = useContext(AppointmentContext);
  const [departmentFilter, setDepartmentFilter] = useState("");

  const filtered = departmentFilter
    ? doctors.filter((d) => d.department === departmentFilter)
    : doctors;

  const departments = [...new Set(doctors.map((d) => d.department))];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Available Doctors</h2>
      <FilterBar
        filter={departmentFilter}
        setFilter={setDepartmentFilter}
        options={departments}
        label="Filter by Department"
      />
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
};

export default DoctorList;