import { useEffect } from "react";

import LowerElectricity from "../assets/Image/lowerBill.avif";
import EcoFriendly from "../assets/Image/premium_photo-1733306416524-051af34aa7bd.avif";
import EnergyIndependent from "../assets/Image/enegyIndependent.webp";
import PowerBackup from "../assets/Image/powerbackup2.avif";

import AOS from "aos";
import "aos/dist/aos.css";

function WhyChooseSolar() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  const benefits = [
    {
      image: LowerElectricity,
      title: "Lower Electricity Bills",
      description:
        "Generate your own clean energy and significantly reduce monthly electricity costs for your home or business.",
      animation: "fade-up-right",
    },
    {
      image: EcoFriendly,
      title: "Eco-Friendly Energy",
      description:
        "Reduce your carbon footprint and contribute to a cleaner, more sustainable future with renewable solar energy.",
      animation: "fade-up-left",
    },
    {
      image: EnergyIndependent,
      title: "Energy Independence",
      description:
        "Take control of your energy needs and reduce dependence on traditional power grids and rising utility rates.",
      animation: "fade-up-right",
    },
    {
      image: PowerBackup,
      title: "Reliable Power Backup",
      description:
        "Stay powered during outages with advanced solar battery storage systems and dependable backup energy.",
      animation: "fade-up-left",
    },
  ];

  return (
    <section className="bg-[#020D15] py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div 
          className="text-center mb-16"
          data-aos="fade-up"
        >
          <span className="text-yellow-400 font-semibold uppercase tracking-[3px]">
            Why Choose Solar
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Smart Solar Solutions For A Better Future
          </h2>

          <p className="text-[#A3B3C2] max-w-3xl mx-auto mt-5 text-lg">
            Experience the benefits of renewable energy with cost-effective,
            environmentally friendly, and reliable solar power systems.
          </p>
        </div>


        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {benefits.map((item, index) => (

            <div
              key={index}
              data-aos={item.animation}
              data-aos-delay={index * 200}
              className="
                group 
                bg-[#081720] 
                border 
                border-[#132733] 
                rounded-3xl 
                overflow-hidden 
                hover:border-yellow-400 
                hover:-translate-y-2 
                transition-all 
                duration-300
              "
            >

              {/* Image */}
              <div className="h-72 overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full 
                    h-full 
                    object-cover 
                    group-hover:scale-110 
                    transition-transform 
                    duration-700
                  "
                />

              </div>


              {/* Content */}
              <div className="p-8">

                <h3 className="text-2xl font-bold text-white mb-4">
                  {item.title}
                </h3>


                <p className="text-[#A3B3C2] leading-7">
                  {item.description}
                </p>


                <button
                  className="
                    mt-6 
                    px-6 
                    py-3 
                    rounded-full 
                    bg-green-500 
                    text-black 
                    font-semibold 
                    hover:scale-105 
                    transition-all 
                    duration-300
                  "
                >
                  Learn More
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseSolar;