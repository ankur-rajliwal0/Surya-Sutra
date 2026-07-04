import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaHome,
  FaBuilding,
  FaTools,
  FaBatteryFull,
  FaLightbulb,
  FaBolt,
} from "react-icons/fa";

import Residential from "../assets/Image/Residential Solar Installation.webp";
import Commercial from "../assets/Image/Commercial Solar Installation.webp";
import Maintenance from "../assets/Image/Solar Panel Maintenance.webp";
import Battery from "../assets/Image/Battery Storage Solutions.webp";
import Consultation from "../assets/Image/Solar Consultation.webp";
import Upgrades from "../assets/Image/System Upgrades.webp";

const services = [
  {
    image: Residential,
    icon: <FaHome />,
    title: "Residential Solar Installation",
    description:
      "Custom solar solutions for homes to reduce electricity bills and maximize energy savings.",
    animation: "fade-up",
  },
  {
    image: Commercial,
    icon: <FaBuilding />,
    title: "Commercial Solar Installation",
    description:
      "Efficient solar systems designed for businesses and commercial properties.",
    animation: "fade-up",
  },
  {
    image: Maintenance,
    icon: <FaTools />,
    title: "Solar Panel Maintenance",
    description:
      "Professional cleaning, inspection, and maintenance services for peak performance.",
    animation: "fade-up",
  },
  {
    image: Battery,
    icon: <FaBatteryFull />,
    title: "Battery Storage Solutions",
    description:
      "Store excess solar energy and enjoy reliable backup power whenever needed.",
    animation: "fade-up",
  },
  {
    image: Consultation,
    icon: <FaLightbulb />,
    title: "Solar Consultation",
    description:
      "Expert guidance to help you choose the best solar solution for your needs.",
    animation: "fade-up",
  },
  {
    image: Upgrades,
    icon: <FaBolt />,
    title: "System Upgrades",
    description:
      "Upgrade existing solar systems with advanced technology for better efficiency.",
    animation: "fade-up",
  },
];

const OurServices = () => {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 80,
      easing: "ease-out",
    });

    AOS.refresh();
  }, []);

  return (
    <section id="services" className="py-20 bg-[#020D15] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-5">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-green-500 font-semibold uppercase tracking-widest">
            Our Services
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Complete Solar Solutions
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            We provide complete solar energy solutions for homes,
            businesses, and industries with professional installation,
            maintenance, and support.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              data-aos={service.animation}
              data-aos-delay={index * 100}
              className="group bg-[#0A1722] rounded-2xl overflow-hidden border border-gray-800 hover:border-green-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg transform-gpu"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500 flex items-center justify-center text-green-500 text-3xl mb-5">
                  {service.icon}
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>

                <button
                  type="button"
                  className="mt-5 text-green-500 font-semibold hover:text-green-400 transition-colors duration-300"
                >
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;