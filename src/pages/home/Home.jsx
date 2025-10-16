import React from "react";
import { Helmet } from "react-helmet";
import Navbar from "../../components/Navbar";
import Hero from "../home/hero/Hero";
import WhyChoose from "../home/whychoose/WhyChooseUs";
import AboutView from "./aboutvie/AboutView";
import PartnerSlider from "../logoslider/PartnerSlider";
import EventMemorySlider from "../records/EventMemorySlider";

import VideoSlider from "../gallery/VideoSlider";
import EventGallery from "../service/EventGallery";
import Footer from "../../components/Footer";

const Home = () => {
  return (
    <>
      <Helmet>
        <title></title>
        <meta
          name="description"
          content="Discover serviced apartments and premium rentals at Zenova Stays Porur. Comfortable stays in Chennai with low prices, modern rooms, and easy booking."
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Helmet>

      <Navbar />
      <Hero/>
      <WhyChoose/>
      <AboutView/>
      <PartnerSlider/>
      <EventMemorySlider/>
      <VideoSlider/>
      <EventGallery/>
      <Footer/>
    </>
  );
};

export default Home;
