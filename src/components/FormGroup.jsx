import React from "react";

const FormGroup = ({ label, children }) => {
  return (
    <div className="flex flex-col">
      <label className="font-medium mb-1">{label}</label>
      {children}
    </div>
  );
};

export default FormGroup;