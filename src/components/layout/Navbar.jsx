import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#171717] shadow-2xl fixed w-full z-100">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-xl font-dmmedium font-bold text-white">
            Galang
          </div>

          {/* Menu Desktop */}
          <div className="hidden md:flex space-x-6 font-dmregular">
            <a href="#" className="text-white hover:text-gray-300">
              Home
            </a>
            <a href="#" className="text-white hover:text-gray-300">
              About
            </a>
            <a href="#" className="text-white hover:text-gray-300">
              Services
            </a>
            <a href="#" className="text-white hover:text-gray-300">
              Contact
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden focus:outline-none"
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu with Animation */}
      <div
        className={`md:hidden bg-transparent px-4 overflow-hidden transition-all duration-300 ease-in-out
        ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <a href="#" className="block py-2 text-white hover:text-gray-300">
          Home
        </a>
        <a href="#" className="block py-2 text-white hover:text-gray-300">
          Skills
        </a>
        <a href="#" className="block py-2 text-white hover:text-gray-300">
          Projects
        </a>
        <a href="#" className="block py-2 text-white hover:text-gray-300">
          Contact
        </a>
        <a href="#" className="block py-2 text-white hover:text-gray-300">
          About
        </a>
      </div>
    </nav>
  );
}
