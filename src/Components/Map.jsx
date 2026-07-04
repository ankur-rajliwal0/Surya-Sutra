import React, { useEffect } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";

function Map() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true,     // animation happens only once
    });
  }, []);
  return (
    <>
  {/* Full Width Map Section */}
<section className="bg-[#020D15] ">
  <div className="text-center mb-10 px-6">
    <span className="text-green-400 uppercase tracking-[6px] text-sm font-semibold">
      Our Location
    </span>

    <h2 className="text-4xl md:text-6xl font-bold text-white mt-4">
      Visit <span className="text-green-500">Surya Sutra Renewables</span>
    </h2>

    <p className="text-gray-400 max-w-3xl mx-auto mt-6 text-lg">
      Find us easily on Google Maps and visit our office for solar consultation,
      installation planning, and renewable energy solutions.
    </p>
  </div>

  <div className="w-full px-20 md:px-8" data-aos="fade-up"
     data-aos-duration="3000">
    <div className="overflow-hidden rounded-[30px] border border-green-500/20 shadow-2xl shadow-green-500/10">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3475.6393251831605!2d75.78548047531955!3d29.410105375249213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391181b18a2b20f5%3A0x443496398798d56d!2sSurya%20Sutra%20Renewables!5e0!3m2!1sen!2sin!4v1781815256725!5m2!1sen!2sin"
        width="100%"
        height="700"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Surya Sutra Renewables Location"
        className="w-full"
      />
    </div>
  </div>
</section>
    </>
  )
}

export default Map
