import React from "react";
import { useAuth } from "../context/AuthContext";
import "./PatientDashboard.css";

function AdminDashboard() {
  const { users, appointments, doctors } = useAuth();

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      <div className="stats">
        <p>Total Users: {users.length}</p>
        <p>Total Doctors: {doctors.length}</p>
        <p>Total Appointments: {appointments.length}</p>
      </div>
      <h2>All Users</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} - {user.role}</li>
        ))}
      </ul>
      <h2>All Appointments</h2>
      <ul>
        {appointments.map(app => (
          <li key={app.id}>{app.patientName} with {app.doctorName} on {app.date} at {app.time} - {app.status}</li>
        ))}
      </ul>
    </div>
  );
}

export default AdminDashboard;