import React from "react";

const FilterBar = ({ filter, setFilter, options, label }) => {
  return (
    <div className="mb-4">
      <label className="font-medium mr-2">{label}:</label>
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border rounded px-2 py-1"
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;