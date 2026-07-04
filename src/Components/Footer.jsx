import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#01080D] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-10">
          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Surya Sutra
            </h2>

            <p className="text-gray-400 leading-relaxed">
              Empowering homes and businesses with clean, reliable, and
              sustainable solar energy solutions for a greener future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a
                  href="#"
                  className="hover:text-green-500 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-green-500 transition"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-green-500 transition"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-green-500 transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Services
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>Residential Solar</li>
              <li>Commercial Solar</li>
              <li>Solar Maintenance</li>
              <li>Battery Storage</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Contact Info
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>📍 Hisar, Haryana, India</li>
              <li>📞 +91 98176 52639</li>
              <li>✉️ info@suryasutra.com</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/suryasutrarenewables/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-[#0A1722] border border-gray-700 text-white hover:bg-green-500 hover:border-green-500 transition-all duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/surya_sutra_renewables/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-[#0A1722] border border-gray-700 text-white hover:bg-green-500 hover:border-green-500 transition-all duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-[#0A1722] border border-gray-700 text-white hover:bg-green-500 hover:border-green-500 transition-all duration-300"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full bg-[#0A1722] border border-gray-700 text-white hover:bg-green-500 hover:border-green-500 transition-all duration-300"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} Surya Sutra. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <a
              href="#"
              className="text-gray-500 hover:text-green-500 transition"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-gray-500 hover:text-green-500 transition"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;