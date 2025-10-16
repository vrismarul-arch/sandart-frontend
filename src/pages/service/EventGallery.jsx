import React, { useEffect, useState } from "react";
import "./ServiceGrid.css";
import AOS from "aos";
import "aos/dist/aos.css";

// Import local images
import event1 from './event/event1.png';
import event2 from './event/event2.png';
import event3 from './event/event3.png';
import event4 from './event/event4.png';
import event5 from './event/event5.png';
import event6 from './event/event6.png';
import event7 from './event/event7.png';
import event8 from './event/event8.png';

const galleryImages = [
  event1,
  event2,
  event3,
  event4,
  event5,
  event6,
  event7,
  event8,
];  
const animations = ["fade-up", "fade-down", "fade-left", "fade-right", "flip-left", "flip-right"];

export default function EventGallery() {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const shuffled = [...galleryImages].sort(() => Math.random() - 0.5);
    setImages(shuffled);

    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  const openModal = (image) => setSelectedImage(image);
  const closeModal = () => setSelectedImage(null);

  return (
    <section className="service-grid-wrapper">
      {/* Header */}
      <div className="service-header" data-aos="fade-down">
        <div className="featured-header">
          <h2 className="background-text" data-text="Gallery">Gallery</h2>
          <h3 className="foreground-text">Event gallery</h3>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="service-grid-container">
        {images.map((image, index) => (
          <div
            key={index}
            className="gallery-card"
            data-aos={animations[index % animations.length]}
            onClick={() => openModal(image)}
          >
            <img src={image} alt={`Event ${index + 1}`} />
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="Zoomed Event" className="modal-image" />
            <span className="modal-close" onClick={closeModal}>&times;</span>
          </div>
        </div>
      )}
    </section>
  );
}
