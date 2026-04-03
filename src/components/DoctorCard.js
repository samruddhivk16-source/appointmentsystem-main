import React from "react";
import { Link } from "react-router-dom";
import "./DoctorCard.css";

function DoctorCard({ doctor }) {
  const extraClass = doctor.id === 2 ? ' offset-down' : '';
  return (
    <div className={`doctor-card${extraClass}`}>
      <img src={doctor.image} alt={doctor.name} />
      <h3>{doctor.name}</h3>
      <p>{doctor.specialty}</p>
      <p>{doctor.experience} years experience</p>
      <p>Fees: ${doctor.fees}</p>
      <Link to={`/doctor/${doctor.id}`}>
        <button>Book Appointment</button>
      </Link>
    </div>
  );
}

export default DoctorCard;