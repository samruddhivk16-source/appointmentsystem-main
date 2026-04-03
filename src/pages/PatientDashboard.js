import React from "react";
import { useAuth } from "../context/AuthContext";
import AppointmentCard from "../components/AppointmentCard";
import "./PatientDashboard.css";

function PatientDashboard() {
  const { user, appointments, updateAppointment } = useAuth();

  const userAppointments = appointments.filter(app => app.patientId === user?.id);

  return (
    <div className="dashboard">
      <h1>Patient Dashboard</h1>
      <h2>My Appointments</h2>
      <div className="appointments-list">
        {userAppointments.map(app => (
          <AppointmentCard
            key={app.id}
            appointment={app}
            onUpdate={(updates) => updateAppointment(app.id, updates)}
            role="patient"
          />
        ))}
      </div>
    </div>
  );
}

export default PatientDashboard;