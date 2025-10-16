import "./Hero.css";
import heroBanner from "./hero.png";
import React, { useEffect } from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Hero() {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="hero">
      <div className="hero-content-wrapper">
        {/* Left side: Text */}
        <div className="hero-text" data-aos="fade-right">
          <h1 className="hero-title">Dr. K. Latha Maheswari</h1>
          <p className="hero-subtitle">
            Visionary entrepreneur & founder of{" "}
            <strong>VAC Academy of Fine Arts</strong>, empowering generations
            through creativity and skill.
          </p>
          <Button
            type="primary"
            size="large"
            onClick={() => navigate("/booking-form")} // 👈 Navigate to booking form
          >
            Booking Shows
          </Button>
        </div>

        {/* Right side: Image */}
        <div className="hero-image" data-aos="fade-left">
          <img src={heroBanner} alt="Hero Banner" />
        </div>
      </div>
    </section>
  );
}
