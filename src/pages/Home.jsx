import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Link } from "react-router-dom";
import { Autoplay } from "swiper/modules";

const Home = () => {
  const products = [
     {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504800574/LT/UW/VH/12272767/s-s-drain-cover-500x500.jpg",
      name: "SS Drain Cover",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504798388/ZS/HS/LG/12272767/stainless-steel-floor-drain-500x500.jpg",
      name: "Stainless Steel Floor Drain",
    },
     {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504800574/LT/UW/VH/12272767/s-s-drain-cover-500x500.jpg",
      name: "SS Drain Cover",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504798388/ZS/HS/LG/12272767/stainless-steel-floor-drain-500x500.jpg",
      name: "Stainless Steel Floor Drain",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504808293/WR/IK/BN/12272767/gi-manhole-cover-500x500.jpeg",
      name: "GI Manhole Cover",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/8/538494990/DT/UM/AM/12272767/technodrain-channel-drain-500x500.jpeg",
      name: "Techno Drain Channel Drain",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504800574/LT/UW/VH/12272767/s-s-drain-cover-500x500.jpg",
      name: "SS Drain Cover",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504798388/ZS/HS/LG/12272767/stainless-steel-floor-drain-500x500.jpg",
      name: "Stainless Steel Floor Drain",
    },
  ];

  return (
    <div className="w-full">

      {/* ===== SLIDER ===== */}
      <div className="w-full py-3 bg-gray-100">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={4}
          loop={true} // 🔥 infinite scroll
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {products.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="relative group overflow-hidden rounded-md shadow-sm bg-white">

                {/* IMAGE */}
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-60 object-cover"
                />

                {/* BOTTOM TITLE */}
                <div className="absolute bottom-0 w-full bg-black/60 text-white text-center py-2 text-sm">
                  {item.name}
                </div>

                {/* HOVER BUTTON */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition">
                  <button className="bg-white text-green-700 px-4 py-1 rounded shadow">
                    Get Best Quote
                  </button>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ===== ABOUT SECTION (your existing) ===== */}
      <div className="max-w-6xl mx-auto px-6 py-10 text-center">
        <h1 className="text-3xl font-semibold text-gray-800">
          About Us
        </h1>

        {/* underline */}
        <div className="w-16 h-[3px] bg-blue-600 mx-auto mt-2 mb-6"></div>

        <p className="text-gray-600 leading-relaxed text-md">
          Established in year <span className="font-semibold">2014</span>, 
          "Manhole Systems" is Manufacturer and Wholesaler 
          of Shower Drain, Channel Drain and Manhole Cover and Stainless Steel 
          Kitchen Channel Drain. All our products are manufactured using 
          optimum quality raw material sourced from trusted vendors. Supported 
          by a team of expert professionals, we ensure industry-standard 
          quality and customer satisfaction with strong after-sales support.
        </p>

        <button className="mt-4 text-blue-600 font-medium hover:underline">
          + Read More
        </button>
      </div>



      {/* ===== INFO CARDS ===== */}
      <div className="max-w-6xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* CARD 1 */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">
            Icon
          </div>
          <div>
            <h3 className="text-gray-500 text-sm">Nature of Business</h3>
            <p className="font-semibold text-gray-800">Manufacturer</p>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">
            Icon
          </div>
          <div>
            <h3 className="text-gray-500 text-sm">Legal Status</h3>
            <p className="font-semibold text-gray-800">Limited Company</p>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">
            Icon
          </div>
          <div>
            <h3 className="text-gray-500 text-sm">Annual Turnover</h3>
            <p className="font-semibold text-gray-800">1.5 - 5 Cr</p>
          </div>
        </div>

        {/* CARD 4 */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">
            Icon
          </div>
          <div>
            <h3 className="text-gray-500 text-sm">GST Registration</h3>
            <p className="font-semibold text-gray-800">Jul 2017</p>
          </div>
        </div>



          {/* CARD 4 */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">
            Icon
          </div>
          <div>
            <h3 className="text-gray-500 text-sm">GST Registration</h3>
            <p className="font-semibold text-gray-800">Jul 2017</p>
          </div>
        </div>


          {/* CARD 4 */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">
            Icon
          </div>
          <div>
            <h3 className="text-gray-500 text-sm">GST Registration</h3>
            <p className="font-semibold text-gray-800">Jul 2017</p>
          </div>
        </div>


          {/* CARD 4 */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">
            Icon
          </div>
          <div>
            <h3 className="text-gray-500 text-sm">GST Registration</h3>
            <p className="font-semibold text-gray-800">Jul 2017</p>
          </div>
        </div>


          {/* CARD 4 */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center">
            Icon
          </div>
          <div>
            <h3 className="text-gray-500 text-sm">GST Registration</h3>
            <p className="font-semibold text-gray-800">Jul 2017</p>
          </div>
        </div>

      </div>


     <div className="max-w-6xl mx-auto px-6 py-12">

  {/* TITLE */}
  <h2 className="text-2xl font-semibold text-center text-gray-800">
    Our Products
  </h2>
  <div className="w-12 h-[3px] bg-blue-600 mx-auto mt-2 mb-10"></div>

  {/* PRODUCTS GRID (only 4) */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

    {products.slice(0, 4).map((item, index) => (
      <div
        key={index}
        className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition"
      >
        {/* IMAGE */}
        <div className="h-44 overflow-hidden">
          <img
            src={item.img}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        </div>

        {/* NAME */}
        <div className="p-3 text-center">
          <h3 className="text-sm font-medium text-gray-800">
            {item.name}
          </h3>
        </div>
      </div>
    ))}

  </div>

  {/* BUTTON */}
  <div className="flex justify-center mt-8">
    <Link
      to="/products"
      className="px-6 py-2 bg-green-700 text-white rounded hover:bg-green-800 transition shadow-md hover:shadow-lg"
    >
      View All Products →
    </Link>
  </div>

</div>


      <div className="mt-20">

  {/* ===== TITLE ===== */}
  <h2 className="text-2xl font-semibold text-center text-gray-800">
    Ratings & Reviews
  </h2>
  <div className="w-12 h-[3px] bg-blue-600 mx-auto mt-2 mb-10"></div>

  {/* ===== OVERALL RATING ===== */}
  <div className="flex flex-col items-center mb-10">
    <h1 className="text-4xl font-bold text-green-700">4.5 ⭐</h1>
    <p className="text-gray-600 text-sm mt-1">Based on 120+ reviews</p>
  </div>

  {/* ===== SATISFACTION STATS ===== */}
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">

    <div className="bg-white shadow-md rounded-lg p-5 text-center">
      <h3 className="text-xl font-semibold text-green-700">95%</h3>
      <p className="text-gray-600 text-sm mt-1">Product Quality</p>
    </div>

    <div className="bg-white shadow-md rounded-lg p-5 text-center">
      <h3 className="text-xl font-semibold text-green-700">92%</h3>
      <p className="text-gray-600 text-sm mt-1">On-Time Delivery</p>
    </div>

    <div className="bg-white shadow-md rounded-lg p-5 text-center">
      <h3 className="text-xl font-semibold text-green-700">90%</h3>
      <p className="text-gray-600 text-sm mt-1">Customer Support</p>
    </div>

  </div>


  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

    {[
      {
        name: "Rahul Sharma",
        review: "Excellent product quality and timely delivery. Highly recommended!",
      },
      {
        name: "Amit Verma",
        review: "Very durable materials and good finishing. Worth the price.",
      },
      {
        name: "Sana Khan",
        review: "Customer support was very helpful and responsive.",
      },
      {
        name: "Rohit Patel",
        review: "Fast delivery and product exactly as described.",
      },
      {
        name: "Neha Gupta",
        review: "Affordable pricing with premium quality products.",
      },
      {
        name: "Imran Sheikh",
        review: "Installation support was great. Very satisfied overall.",
      },
    ].map((item, index) => (
      <div
        key={index}
        className="bg-white shadow-md rounded-lg p-5 hover:shadow-xl transition"
      >
      
        <h3 className="font-semibold text-gray-800">{item.name}</h3>


        <div className="text-yellow-500 text-sm mt-1">★★★★★</div>

    
        <p className="text-gray-600 text-sm mt-2">{item.review}</p>
      </div>
    ))}

  </div>
</div>


    </div>
  );
};

export default Home;