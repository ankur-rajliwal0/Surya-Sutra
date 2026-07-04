import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AboutUs = () => {
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true,     // animation happens only once
    });
  }, []);


  return (
    <section className="bg-[#020D15] py-20" id="about">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          <div data-aos="flip-up" >
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200"
              alt="Solar Panels"
              className="rounded-2xl shadow-lg w-full h-[450px] object-cover"
            />
          </div>

          {/* Content */}
          <div data-aos="fade-up-left">
            <span className="text-green-500 font-semibold uppercase tracking-wider">
              About Us
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              Powering a Sustainable Future with Solar Energy
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6">
              At Surya Sutra, we are committed to delivering reliable,
              cost-effective, and environmentally friendly solar energy
              solutions. Our mission is to help homeowners and businesses
              reduce electricity costs while contributing to a greener planet.
            </p>

            <p className="text-gray-400 leading-relaxed mb-8">
              With expert installation, premium-quality solar panels, and
              dedicated support, we ensure every project delivers maximum
              efficiency and long-term value for our customers.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#0A1722] p-5 rounded-xl border border-gray-800">
                <h3 className="text-3xl font-bold text-green-500">500+</h3>
                <p className="text-gray-400 mt-2">Projects Completed</p>
              </div>

              <div className="bg-[#0A1722] p-5 rounded-xl border border-gray-800">
                <h3 className="text-3xl font-bold text-green-500">100%</h3>
                <p className="text-gray-400 mt-2">Customer Satisfaction</p>
              </div>

              <div className="bg-[#0A1722] p-5 rounded-xl border border-gray-800">
                <h3 className="text-3xl font-bold text-green-500">10+</h3>
                <p className="text-gray-400 mt-2">Years Experience</p>
              </div>

              <div className="bg-[#0A1722] p-5 rounded-xl border border-gray-800">
                <h3 className="text-3xl font-bold text-green-500">24/7</h3>
                <p className="text-gray-400 mt-2">Support Service</p>
              </div>
            </div>

            <button className="mt-8 px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;