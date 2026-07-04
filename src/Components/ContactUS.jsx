import React, { useEffect } from "react";
import { FaUser, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

function ContactUS() {
   useEffect(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, []);
      useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true,     // animation happens only once
    });
  }, []);

  return (
    <section id="contact" className="py-20 bg-[#020D15]">
      <div className="max-w-7xl mx-auto px-5" data-aos="zoom-in-right">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-green-500 font-semibold uppercase tracking-widest">
            Get In Touch
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Get a Free Solar Quote
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Ready to switch to solar energy? Fill out the form below and our
            experts will contact you with the best solar solution for your home
            or business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left Side */}
          <div className="bg-[#0A1722] p-8 rounded-3xl border border-gray-800" data-aos="zoom-in-left">
            <h3 className="text-3xl font-bold text-white mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500 flex items-center justify-center text-green-500">
                  <FaPhoneAlt />
                </div>

                <div>
                  <p className="text-gray-400">Phone Number</p>
                  <a
                    href="tel:+919817652639"
                    className="text-white font-semibold hover:text-green-500"
                  >
                    +91 9817652639
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500 flex items-center justify-center text-green-500">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-gray-400">Email Address</p>
                  <p className="text-white font-semibold">
                    info@suryasutra.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500 flex items-center justify-center text-green-500">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-gray-400">Location</p>
                  <p className="text-white font-semibold">
                    Hisar, Haryana, India
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              <div className="bg-[#020D15] p-5 rounded-xl text-center">
                <h4 className="text-3xl font-bold text-green-500">500+</h4>
                <p className="text-gray-400">Projects Completed</p>
              </div>

              <div className="bg-[#020D15] p-5 rounded-xl text-center">
                <h4 className="text-3xl font-bold text-green-500">100%</h4>
                <p className="text-gray-400">Customer Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="bg-[#0A1722] p-8 rounded-3xl border border-gray-800">
            <form className="space-y-6">
              {/* Name */}
              <div>
                <label className="text-gray-300 mb-2 block">
                  Full Name
                </label>

                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" />

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-[#020D15] border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-green-500"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="text-gray-300 mb-2 block">
                  Phone Number
                </label>

                <div className="relative">
                  <FaPhoneAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" />

                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    className="w-full bg-[#020D15] border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-green-500"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-gray-300 mb-2 block">
                  Email Address
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-[#020D15] border border-gray-700 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-green-500"
                  />
                </div>
              </div>

              {/* City */}
              <div>
                <label className="text-gray-300 mb-2 block">
                  City
                </label>

                <input
                  type="text"
                  placeholder="Enter your city"
                  className="w-full bg-[#020D15] border border-gray-700 rounded-xl py-4 px-4 text-white focus:outline-none focus:border-green-500"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-gray-300 mb-2 block">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Tell us about your solar requirements..."
                  className="w-full bg-[#020D15] border border-gray-700 rounded-xl py-4 px-4 text-white resize-none focus:outline-none focus:border-green-500"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg"
              >
                Get Free Quote 🚀
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUS;