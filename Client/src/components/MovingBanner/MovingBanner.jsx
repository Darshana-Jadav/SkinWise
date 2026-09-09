import "./MovingBanner.css";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import acne from "../../assets/images/concerns/acne1.jpg";
//import pigmentation from "../../assets/images/concerns/hyperpigmentation.jpg";
import darkCircles from "../../assets/images/concerns/dark-circles1.jpg";
import drySkin from "../../assets/images/concerns/dry-skin1.jpg";
import oilySkin from "../../assets/images/concerns/oily-skin1.jpg";
//import melasma from "../../assets/images/concerns/melasma.jpg";
import pores from "../../assets/images/concerns/open-pores1.jpg";
import blackheads from "../../assets/images/concerns/blackheads.jpg";

const concerns = [

  {
    name: "Oily Skin",
    image: oilySkin,
    description:
      "Balance excess oil while keeping your skin healthy and hydrated.",
  },

  {
    name: "Open Pores",
    image: pores,
    description:
      "Minimize the appearance of enlarged pores with effective skincare.",
  },

  {
    name: "Acne",
    image: acne,
    description:
      "Understand what causes acne, discover effective ingredients, and build a skincare routine that actually works.",
  },
  // {
  //   name: "Hyperpigmentation",
  //   image: pigmentation,
  //   description:
  //     "Fade dark spots and uneven skin tone with science-backed skincare recommendations.",
  // },
  {
    name: "Dark Circles",
    image: darkCircles,
    description:
      "Learn the real causes of under-eye darkness and find products that target them.",
  },
  {
    name: "Dry Skin",
    image: drySkin,
    description:
      "Restore hydration and strengthen your skin barrier with the right routine.",
  },
  
  // {
  //   name: "Melasma",
  //   image: melasma,
  //   description:
  //     "Understand melasma triggers and explore dermatologist-inspired care.",
  // },
  
  {
    name: "Blackheads",
    image: blackheads,
    description:
      "Clear clogged pores safely and prevent blackheads from coming back.",
  },
];

function MovingBanner() {
  return (
    <section className="moving-banner">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={1}
        loop={true}
        speed={900}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
      >
        {concerns.map((item) => (
          <SwiperSlide key={item.name}>
            <Link to="/learn" className="hero-banner">
              <img
                src={item.image}
                alt={item.name}
                className="hero-image"
              />

              <div className="hero-overlay"></div>

              <div className="hero-content">
                <h1>{item.name}</h1>

                <p>{item.description}</p>

                <button className="hero-btn">
                  Explore Solutions →
                </button>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default MovingBanner;