import React, { useEffect, memo } from "react";

import img1 from "../assets/Image/ChatGPT Image Jun 19, 2026, 01_52_05 AM (1).webp";
import img2 from "../assets/Image/Commercial Solar Installation.webp";
import img3 from "../assets/Image/Solar Panel Maintenance.webp";
import img4 from "../assets/Image/Battery Storage Solutions.webp";
import img5 from "../assets/Image/Solar Consultation.webp";
import img6 from "../assets/Image/System Upgrades.webp";

import img7 from "../assets/Image/gallary1.webp";
import img8 from "../assets/Image/gallary2.webp";
import img9 from "../assets/Image/gallary3.webp";
import img10 from "../assets/Image/gallary4.webp";
import img11 from "../assets/Image/gallary5.webp";
import img12 from "../assets/Image/gallary6.webp";

const images = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
];

const heights = [
  "h-[280px]",
  "h-[420px]",
  "h-[340px]",
  "h-[520px]",
  "h-[300px]",
  "h-[450px]",
];

const GalleryCard = memo(({ image, index }) => {
  return (
    <div
      className="group relative overflow-hidden rounded-3xl bg-[#0b1822]
                 content-visibility-auto"
    >
      <img
        src={image}
        alt={`Solar Project ${index + 1}`}
        loading="lazy"
        decoding="async"
        draggable="false"
        className={`
          w-full
          ${heights[index % heights.length]}
          object-cover
          transition-transform duration-700
          group-hover:scale-110
          transform-gpu
          will-change-transform
        `}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <span className="inline-block rounded-full bg-green-500 px-3 py-1 text-xs text-white">
          Solar Project
        </span>

        <h3 className="mt-3 text-white text-xl font-bold">
          Installation #{index + 1}
        </h3>

        <p className="mt-2 text-sm text-gray-200">
          High-performance solar system engineered for maximum efficiency.
        </p>
      </div>
    </div>
  );
});

function Gallery() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <section className="bg-[#020D15] py-32">
      <div className="max-w-[1700px] mx-auto px-5">

        {/* Heading */}

        <div className="text-center mb-20">
          <span className="text-green-400 tracking-[6px] uppercase text-sm">
            Solar Showcase
          </span>

          <h1 className="mt-4 text-5xl lg:text-7xl font-bold text-white">
            Our Latest
            <span className="text-green-500"> Installations</span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-gray-400">
            Discover our latest residential and commercial solar projects.
          </p>
        </div>

        {/* GRID */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {images.map((image, index) => (
            <GalleryCard
              key={index}
              image={image}
              index={index}
            />
          ))}
        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-8 mt-28">
          {[
            ["500+", "Projects Completed"],
            ["98%", "Customer Satisfaction"],
            ["10MW+", "Solar Capacity Installed"],
            ["24/7", "Technical Support"],
          ].map(([value, text]) => (
            <div key={text} className="text-center">
              <h2 className="text-5xl font-bold text-green-500">
                {value}
              </h2>
              <p className="mt-3 text-gray-400">{text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Gallery;