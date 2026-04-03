import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AppointmentForm(){

  const [name,setName] = useState("");
  const [date,setDate] = useState("");
  const [time,setTime] = useState("");

  const navigate = useNavigate();

  const bookAppointment = ()=>{

    alert("Appointment Booked Successfully");

    navigate("/appointments");

  };

  return(

    <div className="form">

      <h2>Patient Details</h2>

      <input
      placeholder="Patient Name"
      onChange={(e)=>setName(e.target.value)}
      />

      <input
      type="date"
      onChange={(e)=>setDate(e.target.value)}
      />

      <input
      type="time"
      onChange={(e)=>setTime(e.target.value)}
      />

      <button onClick={bookAppointment}>
        Confirm Appointment
      </button>

    </div>

  );
}

export default AppointmentForm;