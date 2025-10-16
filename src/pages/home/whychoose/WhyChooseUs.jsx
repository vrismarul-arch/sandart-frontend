import React, { useEffect } from "react";
import "./WhyChooseUs.css";
import AOS from "aos";
import "aos/dist/aos.css";

const WhyChooseUs = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="why-choose">
      {/* Left Title */}
      <div className="why-left" data-aos="fade-right">
        <h2>Why Choose Us</h2>
      </div>

      {/* Right Side Cards */}
      <div className="why-right">
        <div className="why-card" data-aos="fade-up" data-aos-delay="100">
          <h3>120+</h3>
          <p>Courses across multiple art forms to nurture your creativity.</p>
        </div>

        <div className="why-card" data-aos="fade-up" data-aos-delay="200">
          <h3>10,000+</h3>
          <p>Students empowered with skills, confidence, and professional training.</p>
        </div>

        <div className="why-card" data-aos="fade-up" data-aos-delay="300">
          <h3>20+</h3>
          <p>Years of experience building a trusted institute for aspiring artists.</p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
