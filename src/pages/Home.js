import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Home.css";

function Home() {
  const { user, setBookingMode } = useAuth();
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    if (!user) {
      setBookingMode(true);
      navigate("/login");
    } else {
      navigate("/doctors");
    }
  };

  return (
    <div className="home-container">

      <div className="hero-box">

        <div className="hero-left">

          <h1>
            We Care For <br/>
            Your Health
          </h1>

          <div className="hero-info">

          

            <p>
              Simply browse through our extensive list of trusted doctors,
              schedule your appointment hassle-free.
            </p>

          </div>

          <button className="appointment-btn" onClick={handleBookAppointment}>
            Book appointment →
          </button>

        </div>

        <div className="hero-right">
          <img src="/doctor.png" alt="doctors"/>
        </div>

      </div>

    </div>
  );
}

export default Home;