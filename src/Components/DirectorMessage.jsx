import React from "react";
import directorpic from "../assets/Image/director.webp";

function DirectorMessage() {
  return (
    <section className="relative bg-[#020D15] py-24 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-32 -left-32 w-[450px] h-[450px] bg-green-500/10 blur-[180px] rounded-full"></div>
      <div className="absolute -bottom-32 -right-32 w-[450px] h-[450px] bg-emerald-500/10 blur-[180px] rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Director Image */}
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-3 rounded-[35px] bg-gradient-to-r from-green-500 to-emerald-600 blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>

              <img
                src={directorpic}
                alt="Director"
                className="relative rounded-[30px] object-cover w-full max-w-[500px] border border-green-500/20 shadow-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block text-green-400 uppercase tracking-[6px] text-sm font-semibold mb-5">
              Director's Message
            </span>

            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Building a
              <span className="text-green-500"> Sustainable Future</span>
            </h2>

            <div className="w-24 h-1 bg-green-500 rounded-full mt-6 mb-8"></div>

            <p className="text-gray-300 leading-8 text-lg">
              At <span className="text-white font-semibold">
                Surya Sutra Renewables
              </span>
              , our vision goes beyond installing solar panels. We are committed
              to empowering homes, businesses, and industries with clean,
              reliable, and cost-effective energy solutions that contribute to a
              greener tomorrow.
            </p>

            <p className="text-gray-400 leading-8 text-lg mt-6">
              Every project we undertake reflects our dedication to quality,
              innovation, and customer satisfaction. Our experienced team works
              passionately to deliver energy systems that are efficient,
              durable, and designed for long-term performance.
            </p>

            <p className="text-gray-400 leading-8 text-lg mt-6">
              We sincerely thank our clients, partners, and employees for their
              trust and continued support. Together, we are creating a future
              powered by renewable energy and leaving a positive impact for the
              generations ahead.
            </p>

            {/* Signature */}
            <div className="mt-12">
              <h3 className="text-3xl font-bold text-white">
                Akshay Kundu
              </h3>

              <p className="text-green-400 text-lg mt-2">
                Director
              </p>

              <p className="text-gray-500 mt-1">
                Surya Sutra Renewables
              </p>

              <div className="mt-6 w-40 h-[2px] bg-gradient-to-r from-green-500 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DirectorMessage;