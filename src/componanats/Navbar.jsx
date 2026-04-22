import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showInfo, setShowInfo] = useState(true);

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">

      {/* ===== MAIN NAVBAR ===== */}
      <div className="flex items-center justify-between px-6 h-16">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img
            src="logo.png"
            className="w-14 h-14 object-contain" // 👈 bigger logo
          />
          <h1 className="text-lg font-semibold text-gray-800">
            Manhole Systems
          </h1>
        </div>

        {/* NAV LINKS */}
        <div className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link to="/" className="hover:italic hover:text-black">Home</Link>
          <Link to="/products" className="hover:italic hover:text-black">Products</Link>
          <Link to="/about" className="hover:italic hover:text-black">About</Link>
          <Link to="/contact" className="hover:italic hover:text-black">Contact</Link>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* INFO TOGGLE */}
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
          >
            Info
          </button>

          {/* BUTTONS */}
          <button className="border px-3 py-1 text-green-600 text-sm rounded hover:bg-green-50">
            View Number
          </button>

          <button className="bg-green-700 text-white px-3 py-1 rounded text-sm hover:bg-green-800">
            Contact
          </button>
        </div>
      </div>

      {/* ===== SLIDE DOWN INFO PANEL ===== */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          showInfo ? "max-h-40 py-3" : "max-h-0"
        } bg-gray-100 border-t`}
      >
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-700 px-6">
          <span>Pune, Maharashtra</span>
          <span>GST-27********1Z6</span>
          <span>TrustSEAL</span>
          <span>Mobile</span>
          <span>Email</span>
          <span>11 yrs</span>
          <span>⭐ 4.1 (24)</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;