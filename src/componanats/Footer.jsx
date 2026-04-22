import React from "react";

const Footer = () => {
  return (
    <footer className="mt-20 bg-gradient-to-br from-gray-900 to-gray-800 text-gray-300">

      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* ===== COMPANY LINKS ===== */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            Our Company
          </h2>

          <ul className="space-y-2">
            {["About Us", "Our Products", "Contact Us", "Videos", "Photos"].map((item) => (
              <li
                key={item}
                className="cursor-pointer hover:text-white hover:translate-x-1 transition duration-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* ===== CONTACT ===== */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            Reach Us
          </h2>

          <p className="text-sm leading-relaxed">
            Manhole Systems <br />
            Pune - 412105, Maharashtra, India
          </p>

          <p className="mt-3 text-sm">
            <span className="font-medium text-white">M Khalid</span> (Product Manager)
          </p>

          {/* BUTTON */}
          <button className="mt-4 px-4 py-1.5 border border-green-500 text-green-400 rounded hover:bg-green-500 hover:text-white transition">
            View Mobile Number
          </button>

          <p className="mt-2 text-xs text-gray-400">
            74% Call Response Rate
          </p>
        </div>

        {/* ===== ACTIONS ===== */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            Get in Touch
          </h2>

          <div className="flex flex-col gap-3">

            <button className="bg-green-600 hover:bg-green-700 transition px-4 py-2 rounded text-white shadow-md hover:shadow-lg">
              Send SMS
            </button>

            <button className="bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded text-white shadow-md hover:shadow-lg">
              Send Email
            </button>

            {/* SHARE */}
            <div className="mt-4">
              <p className="text-sm mb-2">Share us via</p>
              <div className="flex gap-3">
                {["🌐", "📧", "📱"].map((icon, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 flex items-center justify-center bg-gray-700 rounded-full hover:bg-green-500 transition cursor-pointer"
                  >
                    {icon}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* ===== DIVIDER ===== */}
      <div className="border-t border-gray-700"></div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="max-w-7xl mx-auto px-6 py-4 text-center text-xs text-gray-400">

        <p className="hover:text-white transition cursor-pointer">
          All Rights Reserved (Terms of Use)
        </p>

        <p className="mt-1">
          Developed & Managed by{" "}
          <span className="text-green-400 hover:underline cursor-pointer">
            IndiaMART InterMESH Limited
          </span>
        </p>

      </div>

    </footer>
  );
};

export default Footer;