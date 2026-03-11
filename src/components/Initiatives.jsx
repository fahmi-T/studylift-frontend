import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

import sudhaar from "../assets/Initiatives/Sudhaar.png";
import gyaan from "../assets/Initiatives/Gyaan.png";
import nirmaan from "../assets/Initiatives/Nirmaan.png";
import gogreen from "../assets/Initiatives/Go-Green.png";
import muskaan from "../assets/Initiatives/Muskaan.png";

import "../css/initiatives.css";

const initiatives = [
  { img: sudhaar, link: "https://swd.vit.edu/flagship/rr/rr.html" },
  { img: gyaan, link: "https://swd.vit.edu/flagship/utkrash/utkarsh.html" },
  { img: nirmaan, link: "https://youtu.be/9xoo9GvsK5o" },
  { img: gogreen, link: "https://youtu.be/eifgT3ustW0" },
  { img: muskaan, link: "https://swd.vit.edu/flagship/blood-d/blood.html" },
];

const Initiatives = () => {
  return (
    <div className="Initiatives">
      <div className="title">
        <h1>
          <span>OUR</span> INITIATIVES
        </h1>
      </div>

      <Swiper
        modules={[EffectCoverflow, Navigation]}
        effect="coverflow"
        grabCursor
        centeredSlides
        slidesPerView={3}
        spaceBetween={30}
        loop={true}
        navigation
        breakpoints={{
          // Mobile
          320: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          // Tablet
          768: {
            slidesPerView: 2,
            spaceBetween: 25,
          },
          // Desktop
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        }}
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 150,
          modifier: 1,
          slideShadows: false,
        }}
        className="initiative-swiper"
      >
        {initiatives.map((item, index) => (
          <SwiperSlide key={index} className="initiative-slide">
            <img
              src={item.img}
              alt={`initiative-${index}`}
              onClick={() => window.open(item.link, "_blank")}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Initiatives;
