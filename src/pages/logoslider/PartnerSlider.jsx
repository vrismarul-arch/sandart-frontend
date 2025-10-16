import React, { useEffect } from "react";
import "./PartnerSlider.css";
import AOS from "aos";
import "aos/dist/aos.css";

// Local logo imports
import logo1 from "./corprateparty/aachi.png";
import logo2 from "./corprateparty/amazon.png";
import logo3 from "./corprateparty/asian.png";
import logo4 from "./corprateparty/ctc.png";
import logo5 from "./corprateparty/colors.png";
import logo6 from "./corprateparty/hcl.png";
import logo7 from "./corprateparty/vijay.png";
import logo8 from "./corprateparty/tcs.png";
import logo9 from "./corprateparty/vivo.png";
import logo10 from "./corprateparty/zee.png";
import logo11 from "./corprateparty/sun.png";
import logo12 from "./corprateparty/otto.png";
import logo13 from "./corprateparty/jaya.png";

const PartnerSlider = () => {
  const logos = [
    logo1,
    logo2,
    logo3,
    logo4,
    logo5,
    logo6,
    logo7,
    logo8,
    logo9,
    logo10,
    logo11,
    logo12,
    logo13,
  ];

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out", once: true });
  }, []);

  return (
    <section className="partner-slider">
 <div className="featured-header">
          <h2 className="background-textvedio">SAND ART</h2>
          <h3 className="foreground-text">Corprate Event</h3>
        </div>
      {/* First row - left to right */}
      <div className="slider row1" data-aos="fade-up">
        <div className="slide-track">
          {logos.concat(logos).map((logo, i) => (
            <div className="slide" key={`row1-${i}`}>
              <img src={logo} alt={`Partner ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Second row - right to left */}
      <div className="slider row2" data-aos="fade-up" data-aos-delay="200">
        <div className="slide-track reverse">
          {logos.concat(logos).map((logo, i) => (
            <div className="slide" key={`row2-${i}`}>
              <img src={logo} alt={`Partner ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerSlider;
