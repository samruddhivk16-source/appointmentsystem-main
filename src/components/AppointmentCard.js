import React from "react";
import "./AppointmentCard.css";

function AppointmentCard({ appointment, onUpdate, role }) {
  const handleStatusChange = (status) => {
    if (status === 'cancelled' && !window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }
    onUpdate({ status });
  };

  const handlePayment = () => {
    alert("Payment processing for appointment on " + appointment.date);
    // TODO: Integrate with payment gateway (Stripe, PayPal, etc.)
  };

  return (
    <div className={`appointment-card ${appointment.status}`}>
      <p>Doctor: {appointment.doctorName}</p>
      <p>Patient: {appointment.patientName}</p>
      <p>Date: {appointment.date}</p>
      <p>Time: {appointment.time}</p>
      <p>Status: {appointment.status}</p>
      {role === 'patient' && appointment.status === 'booked' && (
        <div className="appointment-actions">
          <button className="payment-btn" onClick={handlePayment}>Payment</button>
          <button className="cancel-btn" onClick={() => handleStatusChange('cancelled')}>Cancel</button>
        </div>
      )}
      {role === 'doctor' && (
        <>
          <button onClick={() => handleStatusChange('completed')}>Mark Completed</button>
          <button onClick={() => handleStatusChange('cancelled')}>Cancel</button>
        </>
      )}
    </div>
  );
}

export default AppointmentCard;