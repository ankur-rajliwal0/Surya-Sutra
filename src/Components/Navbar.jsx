import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        const section = document.getElementById(id);
        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 300);
    } else {
      const section = document.getElementById(id);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <nav className="bg-[#242450] px-6 md:px-12 lg:px-20 py-4 sticky top-0 z-50 shadow-lg">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => scrollToSection("home")}
          className="cursor-pointer"
        >
          <img
            src="/logo.png"
            alt="Surya Sutra Logo"
            className="h-16 md:h-20"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          <ul className="flex items-center gap-8 text-white font-medium">
            <li>
              <button
                onClick={() => scrollToSection("home")}
                className="hover:text-blue-400 transition"
              >
                Home
              </button>
            </li>

            <li>
              <button
                onClick={() => scrollToSection("about")}
                className="hover:text-blue-400 transition"
              >
                About
              </button>
            </li>

            <li>
              <button
                onClick={() => scrollToSection("services")}
                className="hover:text-blue-400 transition"
              >
                Services
              </button>
            </li>

            <li>
              <Link
                to="/gallery"
                className="hover:text-blue-400 transition"
              >
                Gallery
              </Link>
            </li>

            <li>
              <button
                onClick={() => scrollToSection("howitworks")}
                className="hover:text-blue-400 transition"
              >
                How It Works
              </button>
            </li>

            <li>
              <button
                onClick={() => scrollToSection("faq")}
                className="hover:text-blue-400 transition"
              >
                FAQ
              </button>
            </li>
          </ul>

          <Link
            to="/contact"
            className="px-6 py-3 rounded-full text-white font-medium bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white text-3xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden mt-5 bg-[#2d2d60] rounded-xl p-5">
          <ul className="flex flex-col gap-5 text-white font-medium">
            <li>
              <button onClick={() => scrollToSection("home")}>
                Home
              </button>
            </li>

            <li>
              <button onClick={() => scrollToSection("about")}>
                About
              </button>
            </li>

            <li>
              <button onClick={() => scrollToSection("services")}>
                Services
              </button>
            </li>

            <li>
              <Link
                to="/gallery"
                onClick={() => setMenuOpen(false)}
              >
                Gallery
              </Link>
            </li>

            <li>
              <button onClick={() => scrollToSection("howitworks")}>
                How It Works
              </button>
            </li>

            <li>
              <button onClick={() => scrollToSection("faq")}>
                FAQ
              </button>
            </li>
          </ul>

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="block text-center w-full mt-6 py-3 rounded-full text-white font-medium bg-gradient-to-r from-blue-500 to-purple-600"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;