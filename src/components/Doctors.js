import React from "react";
import { useNavigate } from "react-router-dom";

function Doctors() {

  const navigate = useNavigate();

  const doctors = [
    {id:1, name:"Dr. Smith", speciality:"Cardiologist"},
    {id:2, name:"Dr. John", speciality:"Dermatologist"},
    {id:3, name:"Dr. Lisa", speciality:"Neurologist"}
  ];

  return (

    <div className="doctor-container">

      <h2>Our Doctors</h2>

      {doctors.map((doc)=>(
        <div className="doctor-card" key={doc.id}>

          <h3>{doc.name}</h3>
          <p>{doc.speciality}</p>

          <button
            onClick={()=>navigate("/appointment")}
          >
            Book Appointment
          </button>

        </div>
      ))}

    </div>

  );
}

export default Doctors;