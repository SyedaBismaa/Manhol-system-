import React from "react";

const Products = () => {
  const products = [
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/9/543851983/ST/BS/XG/12272767/manhole-cover-500x500.png",
      name: "Heavy Duty Manhole Cover",
      price: "₹1,200 / Piece",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/6/517333226/TF/BQ/RB/12272767/stainless-steel-manhole-cover-500x500.jpg",
      name: "Stainless Steel Manhole Cover",
      price: "₹2,500 / Piece",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504827936/WP/RY/CQ/12272767/frp-trench-cover-500x500.jpg",
      name: "FRP Trench Cover",
      price: "₹1,800 / Piece",
    },

    // reuse images with different names
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/9/543851983/ST/BS/XG/12272767/manhole-cover-500x500.png",
      name: "Round Manhole Cover",
      price: "₹1,400 / Piece",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/6/517333226/TF/BQ/RB/12272767/stainless-steel-manhole-cover-500x500.jpg",
      name: "Square SS Cover",
      price: "₹2,200 / Piece",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504827936/WP/RY/CQ/12272767/frp-trench-cover-500x500.jpg",
      name: "Drain Trench Cover",
      price: "₹1,600 / Piece",
    },

     {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/9/543851983/ST/BS/XG/12272767/manhole-cover-500x500.png",
      name: "Heavy Duty Manhole Cover",
      price: "₹1,200 / Piece",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/6/517333226/TF/BQ/RB/12272767/stainless-steel-manhole-cover-500x500.jpg",
      name: "Stainless Steel Manhole Cover",
      price: "₹2,500 / Piece",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504827936/WP/RY/CQ/12272767/frp-trench-cover-500x500.jpg",
      name: "FRP Trench Cover",
      price: "₹1,800 / Piece",
    },


     {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/9/543851983/ST/BS/XG/12272767/manhole-cover-500x500.png",
      name: "Heavy Duty Manhole Cover",
      price: "₹1,200 / Piece",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/6/517333226/TF/BQ/RB/12272767/stainless-steel-manhole-cover-500x500.jpg",
      name: "Stainless Steel Manhole Cover",
      price: "₹2,500 / Piece",
    },
    {
      img: "https://5.imimg.com/data5/SELLER/Default/2025/4/504827936/WP/RY/CQ/12272767/frp-trench-cover-500x500.jpg",
      name: "FRP Trench Cover",
      price: "₹1,800 / Piece",
    },

  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-3">

      {/* TITLE */}
      <h1 className="text-3xl font-semibold text-center mb-10">
        Our Products
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {products.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-xl transition"
          >

            {/* IMAGE */}
            <div className="h-56 overflow-hidden">
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            {/* CONTENT */}
            <div className="p-4">
              <h2 className="text-gray-800 font-medium text-md">
                {item.name}
              </h2>

              <p className="text-green-700 font-semibold mt-2">
                {item.price}
              </p>

              {/* BUTTON */}
              <button className="mt-4 w-full border border-green-600 text-green-700 py-1.5 rounded hover:bg-green-600 hover:text-white transition">
                Get Best Quote
              </button>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Products;