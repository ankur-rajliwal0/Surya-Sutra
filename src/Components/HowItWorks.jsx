import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const HowItWorks = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
      easing: "ease-in-out",
    });
  }, []);


  const steps = [
    {
      number: "01",
      title: "Free Consultation",
      description:
        "Our experts discuss your energy needs and explain the best solar solutions for your property.",
      animation: "fade-right",
    },
    {
      number: "02",
      title: "Site Assessment",
      description:
        "We inspect your location, analyze sunlight exposure, and design a customized solar system.",
      animation: "zoom-in",
    },
    {
      number: "03",
      title: "Solar Installation",
      description:
        "Our certified technicians install your solar panels safely and efficiently.",
      animation: "zoom-in",
    },
    {
      number: "04",
      title: "Start Saving Money",
      description:
        "Enjoy clean renewable energy and significantly lower electricity bills from day one.",
      animation: "fade-left",
    },
  ];


  return (
    <section
      className="bg-[#020D15] py-20 overflow-x-hidden"
      id="howitworks"
    >

      <div className="max-w-7xl mx-auto px-5">


        {/* Heading */}
        <div
          className="text-center mb-16"
          data-aos="fade-up"
        >

          <span className="text-green-500 font-semibold uppercase tracking-wider">
            How It Works
          </span>


          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Simple 4-Step Process
          </h2>


          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Going solar has never been easier. Follow our streamlined process
            from consultation to savings.
          </p>

        </div>



        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">


          {steps.map((step, index) => (

            <div
              key={index}
              className="relative"
              data-aos={step.animation}
              data-aos-delay={index * 200}
            >


              {/* Connecting Line */}
              {index !== steps.length - 1 && (
                <div
                  className="
                    hidden 
                    md:block 
                    absolute 
                    top-12 
                    left-[60%] 
                    w-full 
                    h-1 
                    bg-green-500
                  "
                ></div>
              )}



              <div className="relative z-10 text-center">


                {/* Circle */}
                <div
                  className="
                    w-24 
                    h-24 
                    mx-auto 
                    rounded-full 
                    bg-green-500 
                    flex 
                    items-center 
                    justify-center 
                    text-white 
                    text-2xl 
                    font-bold 
                    shadow-lg
                    shadow-green-500/30
                  "
                >
                  {step.number}
                </div>



                {/* Card */}
                <div
                  className="
                    mt-6 
                    bg-[#0A1722] 
                    border 
                    border-gray-800 
                    rounded-2xl 
                    p-6 
                    hover:border-green-500 
                    hover:-translate-y-2
                    transition-all 
                    duration-300
                  "
                >

                  <h3
                    className="
                      text-xl 
                      font-semibold 
                      text-white 
                      mb-3
                    "
                  >
                    {step.title}
                  </h3>


                  <p
                    className="
                      text-gray-400 
                      leading-7
                    "
                  >
                    {step.description}
                  </p>


                </div>


              </div>


            </div>

          ))}


        </div>


      </div>


    </section>
  );
};

export default HowItWorks;