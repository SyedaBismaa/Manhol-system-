import React from "react";

const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      {/* ===== HEADER ===== */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-semibold text-gray-800">
          Get in Touch
        </h1>
        <div className="w-16 h-[3px] bg-green-600 mx-auto mt-2"></div>
        <p className="text-gray-600 mt-4">
          We'd love to hear from you. Reach out for any queries or quotes.
        </p>
      </div>

      {/* ===== MAIN GRID ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* ===== LEFT: CONTACT INFO ===== */}
        <div className="bg-white shadow-md rounded-xl p-6 space-y-6">

          <h2 className="text-xl font-semibold text-gray-800">
            Contact Information
          </h2>

          <div className="space-y-4 text-gray-600 text-sm">

            <p>
              📍 <span className="font-medium text-gray-800">Address:</span><br />
              Pune - 412105, Maharashtra, India
            </p>

            <p>
              👤 <span className="font-medium text-gray-800">Contact Person:</span><br />
              M Khalid (Product Manager)
            </p>

            <p>
              📞 <span className="font-medium text-gray-800">Phone:</span><br />
              +91 XXXXX XXXXX
            </p>

            <p>
              ✉️ <span className="font-medium text-gray-800">Email:</span><br />
              info@technodrain.com
            </p>

            <p className="text-green-700 font-medium">
              74% Call Response Rate
            </p>
          </div>

          {/* QUICK BUTTONS */}
          <div className="flex gap-3 pt-4">
            <button className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
              Call Now
            </button>
            <button className="flex-1 border border-green-600 text-green-700 py-2 rounded hover:bg-green-600 hover:text-white transition">
              WhatsApp
            </button>
          </div>
        </div>

        {/* ===== RIGHT: CONTACT FORM ===== */}
        <div className="bg-white shadow-md rounded-xl p-6">

          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Send a Message
          </h2>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition shadow-md hover:shadow-lg"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>

   

    </div>
  );
};

export default Contact;