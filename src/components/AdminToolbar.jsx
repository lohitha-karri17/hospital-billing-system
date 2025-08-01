import React from "react";
import FilterBar from "./FilterBar";

const AdminToolbar = ({ department, setDepartment, doctor, setDoctor, departments, doctors }) => {
  return (
    <div className="flex gap-4 mb-4 flex-wrap">
      <FilterBar label="Department" filter={department} setFilter={setDepartment} options={departments} />
      <FilterBar label="Doctor" filter={doctor} setFilter={setDoctor} options={doctors} />
    </div>
  );
};

export default AdminToolbar;