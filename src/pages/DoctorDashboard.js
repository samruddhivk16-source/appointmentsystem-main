import React from "react";
import { useAuth } from "../context/AuthContext";
import AppointmentCard from "../components/AppointmentCard";
import "./PatientDashboard.css";

function DoctorDashboard() {
  const { user, appointments, updateAppointment } = useAuth();

  const doctorAppointments = appointments.filter(app => app.doctorId === user?.id);

  return (
    <div className="dashboard">
      <h1>Doctor Dashboard</h1>
      <h2>My Appointments</h2>
      <div className="appointments-list">
        {doctorAppointments.map(app => (
          <AppointmentCard
            key={app.id}
            appointment={app}
            onUpdate={(updates) => updateAppointment(app.id, updates)}
            role="doctor"
          />
        ))}
      </div>
    </div>
  );
}

export default DoctorDashboard;