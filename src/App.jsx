import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BookAppointment from "./pages/BookAppointment";
import DoctorList from "./pages/DoctorList";
import MyAppointments from "./pages/MyAppointments";
import AdminAppointments from "./pages/AdminAppointments";
import AdminLogin from "./pages/AdminLogin";
import { AppointmentProvider } from "./context/AppointmentContext";
import { Navigate } from "react-router-dom";
import Home from "./pages/Home";
function App() {
  return (
    <AppointmentProvider>
      <Router>
        <Navbar />
        <div className="p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book-appointment" element={<BookAppointment />} />
            <Route path="/doctors" element={<DoctorList />} />
            <Route path="/my-appointments" element={<MyAppointments />} />
            <Route path="/admin/appointments" element={<AdminAppointments />} />
            <Route path="/admin-login" element={<AdminLogin />} />
          </Routes>
        </div>
      </Router>
    </AppointmentProvider>
  );
}

export default App;
