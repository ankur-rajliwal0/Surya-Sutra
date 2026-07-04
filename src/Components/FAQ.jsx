import React, { useState } from "react";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "How much does solar installation cost?",
      answer:
        "The cost depends on your energy requirements, system size, and location.",
    },
    {
      question: "How long do panels last?",
      answer:
        "Most solar panels last 25 to 30 years while maintaining excellent performance.",
    },
    {
      question: "Is maintenance required?",
      answer:
        "Solar systems require very little maintenance. Regular cleaning is usually enough.",
    },
    {
      question: "What is the installation timeline?",
      answer:
        "Most residential installations are completed within 1 to 3 days.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (



   
    <section className="bg-[#020D15] py-20" id="faq">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center mb-14">
          <span className="text-green-500 font-semibold uppercase">
            FAQ
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-400 mt-4">
            Find answers to common questions about solar energy.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#0A1722] border border-gray-800 rounded-xl"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5"
              >
                <span className="text-white font-medium">
                  {faq.question}
                </span>

                <span className="text-green-500 text-2xl">
                  {activeIndex === index ? "-" : "+"}
                </span>
              </button>

              {activeIndex === index && (
                <div className="px-5 pb-5">
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;