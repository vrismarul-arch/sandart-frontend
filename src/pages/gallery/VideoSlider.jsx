import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import AOS from "aos";
import "aos/dist/aos.css";
import "./VideoSlider.css";

const videos = [
  { id: 1, src: "https://www.youtube.com/embed/I5X3xz_QdlY?si=eORXDvodExb6LqFQ", title: "Tamil Man Returns" },
  { id: 2, src: "https://www.youtube.com/embed/2G2fQjGe5UE?si=OgYKkU7v55erSKKx", title: "Orthodoxically Me" },
  { id: 3, src: "https://www.youtube.com/embed/iqrI8d7OS7U?si=ACJZhu4GbyxC5QD9", title: "Kancheepuram Maapla" },
  { id: 4, src: "https://www.youtube.com/embed/U24DOZPFBm4?si=L5Bvn1RwFJXC5Vrz", title: "36 Vayadhiniley" },
  { id: 5, src: "https://www.youtube.com/embed/Au5usdtGRL0?si=wsDlFCok55WrY5Lq", title: "Special Show 5" },
  { id: 6, src: "https://www.youtube.com/embed/30JHZjqAFNw?si=y88JSjb-spOKEl6f", title: "Special Show 6" },
];

export default function VideoSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
      <section className="container-vedio" >
      <div className="video-slider-wrap" data-aos="fade-up">

        {/* Featured Header with Background + Foreground Text */}
        <div className="featured-header">
          <h2 className="background-textvedio">SAND ART</h2>
          <h3 className="foreground-text">SAND ART</h3>
        </div>

        {/* Custom Navigation Arrows */}
        <div ref={prevRef} className="nav-btn custom-prev"><ChevronLeft size={22} /></div>
        <div ref={nextRef} className="nav-btn custom-next"><ChevronRight size={22} /></div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          loop={true}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 2800, disableOnInteraction: false }}
          speed={800}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            480: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1400: { slidesPerView: 4 },
          }}
          className="video-swiper"
        >
          {videos.map((v) => (
            <SwiperSlide key={v.id}>
              <div className="video-card" data-aos="zoom-in">
                <div className="video-frame">
                  <iframe
                    src={v.src}
                    title={v.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
