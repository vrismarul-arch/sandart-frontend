import React, { useEffect } from "react";
import "./AboutView.css";
import img1 from "./latha.png";   // top image
import img2 from "./vac.png";     // bottom image
import AOS from "aos";
import "aos/dist/aos.css";

const AboutView = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,   // animation duration
      easing: "ease-in-out",
      once: true,       // animation happens only once
    });
  }, []);

  return (
    <section className="about-view">
      {/* Left stacked images */}
      <div className="about-left" data-aos="fade-right">
        <div className="image-stack">
          {/* Background colored layer */}
          <div className="background-square" data-aos="zoom-in" data-aos-delay="200"></div>

          {/* Bottom main image */}
          <img 
            src={img2} 
            alt="VAC Academy building" 
            className="bottom-image" 
            data-aos="fade-up" 
            data-aos-delay="300" 
          />

          {/* Overlapping top image */}
          <img 
            src={img1} 
            alt="Dr. K. Latha Maheswari" 
            className="top-image" 
            data-aos="fade-left" 
            data-aos-delay="400" 
          />
        </div>
      </div>

      {/* Right content */}
      <div className="about-right" data-aos="fade-left" data-aos-delay="500">
        <h2>
          About <span className="accent-dot">.</span>
        </h2>
        <h2>
          Dr. K. Latha Maheswari
          <span className="accent-dot">.</span>
        </h2>
        <p>
          Introducing <strong>Dr. K. Latha Maheswari</strong>, a resilient entrepreneur hailing 
          from a conservative family in Madurai. She ventured into the professional 
          field and began her career modestly in 2001 by establishing the{" "}
          <strong>VAC Academy of Fine Arts</strong> in Madurai.
        </p>
        <p>
          Specializing in providing professional training to aspiring individuals, 
          the institute has successfully nurtured and guided thousands of students 
          over the years, offering a diverse range of <strong>60 art forms</strong> 
          until 2015.
        </p>
        <a href="#" className="expert-link">Talk To An Expert</a>
      </div>
    </section>
  );
};

export default AboutView;
