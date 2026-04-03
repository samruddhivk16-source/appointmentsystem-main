import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./DoctorDetails.css";

function DoctorDetails() {
  const { id } = useParams();
  const { doctors, bookAppointment, user, setBookingMode } = useAuth();
  const navigate = useNavigate();
  const doctor = doctors.find(d => d.id === parseInt(id));

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleBook = () => {
    if (!user) {
      setBookingMode(true);
      navigate("/login");
      return;
    }
    if (!date || !time) {
      alert("Please select both date and time for your appointment.");
      return;
    }
    bookAppointment({
      doctorId: doctor.id,
      patientId: user.id,
      date,
      time,
      doctorName: doctor.name,
      patientName: user.name
    });
    alert("Appointment booked successfully!");
    navigate("/patient-dashboard");
  };

  if (!doctor) return <div>Doctor not found</div>;

  return (
    <div className="doctor-details">
      <img src={doctor.image} alt={doctor.name} />
      <h1>{doctor.name}</h1>
      <p>Specialty: {doctor.specialty}</p>
      <p>Experience: {doctor.experience} years</p>
      <p>Fees: ${doctor.fees}</p>
      <p>Availability: {doctor.availability.join(", ")}</p>
      <div className="booking">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <select value={time} onChange={(e) => setTime(e.target.value)}>
          <option value="">Select Time</option>
          <option value="9:00 AM">9:00 AM</option>
          <option value="10:00 AM">10:00 AM</option>
          {/* Add more slots */}
        </select>
        <button onClick={handleBook}>Book Appointment</button>
      </div>
    </div>
  );
}

export default DoctorDetails;