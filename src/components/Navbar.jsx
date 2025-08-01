import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppointmentContext } from "../context/AppointmentContext";

const Navbar = () => {
  const { isAdmin, logout } = useContext(AppointmentContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // reset admin state
    navigate("/");
  };

  return (
    <nav className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="space-x-6 text-sm md:text-base">
        <Link to="/book-appointment" className="hover:underline">
          Book Appointment
        </Link>
        <Link to="/doctors" className="hover:underline">
          Doctors
        </Link>
        <Link to="/my-appointments" className="hover:underline">
          My Appointments
        </Link>
        {isAdmin && (
          <Link to="/admin/appointments" className="hover:underline">
            Admin Appointments
          </Link>
        )}
      </div>
      <div>
    {isAdmin ? (
      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
      >
        Logout
      </button>
    ) : (
      <Link
        to="/admin-login"
        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
      >
        Admin Login
      </Link>
    )}
  </div>
    </nav>
  );
};

export default Navbar;
