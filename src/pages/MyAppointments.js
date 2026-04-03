import React from "react";

function MyAppointments(){

  return(

    <div>

      <h2>My Appointments</h2>

      <div className="appointment-card">

        <p>Doctor : Dr. Smith</p>
        <p>Date : 25 March</p>
        <p>Time : 10:00 AM</p>

        <button className="cancel">
          Cancel
        </button>

        <button className="pay">
          Make Payment
        </button>

      </div>

    </div>

  );
}

export default MyAppointments;