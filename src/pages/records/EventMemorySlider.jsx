import React, { useEffect, useRef, useState } from "react";
import "./EventMemorySlider.css";
import AOS from "aos";
import "aos/dist/aos.css";
import moment1 from "./memory/moment1.png";
import moment2 from "./memory/moment2.png";
import moment3 from "./memory/moment3.png";
import moment4 from "./memory/moment4.png";
import moment5 from "./memory/moment5.png";
import moment6 from "./memory/moment6.png";


const memories = [
  { img: moment1, year: "Event 2024", title: "Event Conferences", link: "/memories" },
  { img: moment2, year: "Event 2024", title: "Event Conferences", link: "/memories" },
  { img: moment3, year: "Event 2024", title: "Event Conferences", link: "/memories" },
  { img: moment4, year: "Event 2024", title: "Event Conferences", link: "/memories" },
  { img: moment5, year: "Event 2024", title: "Event Conferences", link: "/memories" },
  { img: moment6, year: "Event 2024", title: "Event Conferences", link: "/memories" },
];

const EventMemorySlider = () => {
  const sliderRef = useRef(null);
  const [overlayImg, setOverlayImg] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-in-out", once: true });

    const slider = sliderRef.current;
    let scrollAmount = 0;
    const speed = 0.5; // smooth auto scroll for desktop
    let requestId;

    const scrollSlider = () => {
      if (window.innerWidth > 768) { // only auto-scroll on desktop
        if (slider) {
          scrollAmount += speed;
          if (scrollAmount >= slider.scrollWidth / 2) scrollAmount = 0;
          slider.scrollLeft = scrollAmount;
          requestId = requestAnimationFrame(scrollSlider);
        }
      }
    };

    requestId = requestAnimationFrame(scrollSlider);

    const handleScroll = () => {
      if (slider) {
        const index = Math.round(slider.scrollLeft / slider.offsetWidth);
        setCurrentIndex(index % memories.length);
      }
    };

    slider.addEventListener("scroll", handleScroll);

    return () => {
      cancelAnimationFrame(requestId);
      slider.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const sliderItems = [...memories, ...memories]; // duplicate for seamless scroll

  return (
    <section className="memory-section sp1">
      <div className="container">
       
 <div className="featured-header">
          <h2 className="background-textvedio">SAND ART</h2>
          <h3 className="foreground-text text-black">Moments at Shows</h3>
        </div>
        <div className="memory-slider" ref={sliderRef}>
          {sliderItems.map((item, index) => (
            <div
              className="memory-box"
              key={index}
              data-aos="fade-up"
              data-aos-delay={(index % memories.length) * 200}
              onClick={() => setOverlayImg(item.img)}
            >
              <div className="img-container">
                <img src={item.img} alt={item.title} />
              </div>
              
            </div>
          ))}
        </div>

        {/* Pagination dots for mobile */}
        <div className="pagination-dots">
          {memories.map((_, idx) => (
            <span
              key={idx}
              className={idx === currentIndex ? "dot active" : "dot"}
            ></span>
          ))}
        </div>
      </div>

      {overlayImg && (
        <div className="overlay" onClick={() => setOverlayImg(null)}>
          <span className="close-btn">&times;</span>
          <div className="overlay-content">
            <img src={overlayImg} alt="Full View" />
          </div>
        </div>
      )}
    </section>
  );
};

export default EventMemorySlider;
