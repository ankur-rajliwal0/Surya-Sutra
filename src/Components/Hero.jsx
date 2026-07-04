import { useEffect } from "react";
import heropic from "../assets/Image/heropic.webp";
import { FaPhoneAlt } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

function Hero() {

    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true,     // animation happens only once
    });
  }, []);

  return (
    <section className="relative h-[90vh] w-full overflow-hidden" id="home">

      {/* Background Image */}
      <img
        src={heropic}
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Blue Overlay */}
      <div className="absolute inset-0 bg-[#020D15]/40"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6" data-aos="fade-right" >

        <h1 className="text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
          Renewables Energy is Future
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl">
          Reduce electricity costs and embrace sustainable energy with reliable solar solutions designed for homes and businesses.
        </p>

        <a
          href="tel:+919817652639"
          className="inline-flex items-center gap-2 mt-8 px-8 py-4 rounded-full text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition duration-300 shadow-lg"
        >
          <FaPhoneAlt />
          Call Now
        </a>

      </div>
    </section>
  );
}

export default Hero;