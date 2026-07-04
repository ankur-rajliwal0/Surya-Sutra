import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Sharma",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      review:
        "The solar installation process was smooth and professional. My electricity bill has reduced significantly, and I couldn't be happier with the results.",
    },
    {
      name: "Priya Verma",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
      review:
        "Excellent service from consultation to installation. The team explained everything clearly and completed the project on time.",
    },
    {
      name: "Amit Singh",
      image: "https://randomuser.me/api/portraits/men/67.jpg",
      rating: 5,
      review:
        "Highly recommended! The quality of work and customer support exceeded my expectations. Solar energy was the best investment for my home.",
    },
    {
      name: "Neha Gupta",
      image: "https://randomuser.me/api/portraits/women/22.jpg",
      rating: 5,
      review:
        "Very professional team and great after-sales support. Highly satisfied with the installation.",
    },
  ];

  return (
    <section className="bg-[#020D15] py-20">
      <div className="max-w-7xl mx-auto px-5">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-green-500 font-semibold uppercase tracking-wider">
            Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            What Our Customers Say
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Trusted by homeowners and businesses for reliable solar energy
            solutions and exceptional customer service.
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          slidesPerView={3}
          spaceBetween={30}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          modules={[Pagination, Autoplay]}
          breakpoints={{
            320: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[#0A1722] border border-gray-800 rounded-2xl p-8 hover:border-green-500 transition-all duration-300 h-full min-h-[300px]">
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-green-500"
                  />

                  <div>
                    <h3 className="text-white font-semibold text-lg">
                      {item.name}
                    </h3>

                    <div className="flex text-yellow-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 leading-relaxed italic">
                  "{item.review}"
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;