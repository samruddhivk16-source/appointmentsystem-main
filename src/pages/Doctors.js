import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import DoctorCard from "../components/DoctorCard";
import "./Doctors.css";

function Doctors() {
  const { doctors } = useAuth();
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");

  const filteredDoctors = doctors.filter(doc =>
    doc.name.toLowerCase().includes(search.toLowerCase()) &&
    (specialty === "" || doc.specialty === specialty)
  );

  return (
    <div className="doctors-container">
      <h1>All Doctors</h1>
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
          <option value="">All Specialties</option>
          <option value="Cardiology">Cardiology</option>
          <option value="Dermatology">Dermatology</option>
          <option value="Neurology">Neurology</option>
          {/* Add more */}
        </select>
      </div>
      <div className="doctors-grid">
        {filteredDoctors.map(doctor => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}

export default Doctors;