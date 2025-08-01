import React from "react";

const Modal = ({ isOpen, onClose, onConfirm, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-sm">
        <p className="mb-4">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
          >Cancel</button>
          <button
            onClick={onConfirm}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >Confirm</button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
