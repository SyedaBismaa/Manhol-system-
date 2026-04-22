import React from "react";

const About = () => {
  const images = [
    "https://5.imimg.com/data5/SELLER/Default/2022/6/BW/II/GX/12272767/recessed-manhole-cover-1--1000x1000.jpg",
    "https://5.imimg.com/data5/SELLER/Default/2024/7/437557985/II/UD/PE/12272767/techno-drain-warehouse-g-1000x1000.jpeg",
    "https://5.imimg.com/data5/SELLER/Default/2024/7/437558425/GK/WL/HY/12272767/techno-drain-warehouse-c-1000x1000.jpeg",
    "https://5.imimg.com/data5/SELLER/Default/2024/7/437557215/XL/TT/WL/12272767/techno-drain-warehouse-f-1000x1000.jpeg",
    "https://5.imimg.com/data5/SELLER/Default/2024/7/437557465/KJ/PG/ZF/12272767/techno-drain-warehouse-e-1000x1000.jpeg",
    "https://5.imimg.com/data5/SELLER/Default/2022/7/PB/CX/DJ/12272767/3-2--1000x1000.jpeg",
    "https://5.imimg.com/data5/SELLER/Default/2024/7/437460901/UQ/DZ/RC/12272767/techno-drain-warehouse-1000x1000.jpeg",
    "https://5.imimg.com/data5/SELLER/Default/2024/7/437558425/GK/WL/HY/12272767/techno-drain-warehouse-c-1000x1000.jpeg",
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      {/* ===== TEXT SECTION ===== */}
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-3xl font-semibold text-gray-800">
          Manhole Systems
        </h1>

        <div className="w-16 h-[3px] bg-blue-600 mx-auto mt-2 mb-6"></div>

        <p className="text-gray-600 leading-relaxed text-md">
          Established in year <span className="font-semibold">2014</span>, 
          "Manhole Systems" is Manufacturer and Wholesaler 
          of Shower Drain, Channel Drain and Manhole Cover and Stainless Steel 
          Kitchen Channel Drain. All our products are manufactured using optimum 
          quality raw material sourced from trusted vendors. Supported by a team 
          of expert professionals, we ensure industry-standard quality and 
          customer satisfaction with strong after-sales support.
          <br /><br />
          We have a dynamic team of designers and engineers working towards 
          complete drainage solutions with a focus on quality, efficiency, 
          and elegant design.
          <br /><br />
          We are grateful to <span className="font-semibold">Mr. Mohammed Khalid</span> 
          for his continuous support and guidance.
        </p>
      </div>

      {/* ===== ALBUM SECTION ===== */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Company’s Album
        </h2>

        <div className="w-12 h-[3px] bg-blue-600 mx-auto mt-2 mb-10"></div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {images.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg shadow-md group cursor-pointer"
            >
              <img
                src={img}
                alt="company"
                className="w-full h-56 object-cover group-hover:scale-110 transition duration-300"
              />

        
            </div>
          ))}

        </div>
      </div>


      {/* ====Fact Sheet ===== */}
   <div className="mt-20">

  {/* TITLE */}
  <h2 className="text-2xl font-semibold text-center text-gray-800">
    Factsheet
  </h2>
  <div className="w-12 h-[3px] bg-blue-600 mx-auto mt-2 mb-10"></div>

  {/* GRID */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

    {/* ===== BASIC INFO ===== */}
    <div className="bg-white shadow-md rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-700">
        Basic Information
      </h3>

      <div className="space-y-2 text-sm text-gray-600">
        <p><span className="font-medium text-gray-800">Nature of Business:</span> Manufacturer</p>
        <p><span className="font-medium text-gray-800">Additional Business:</span> Factory / Manufacturing</p>
        <p><span className="font-medium text-gray-800">Company CEO:</span> M Khalid</p>
        <p><span className="font-medium text-gray-800">Registered Address:</span> Pune - 412105, Maharashtra</p>
        <p><span className="font-medium text-gray-800">Employees:</span> Upto 10 People</p>
        <p><span className="font-medium text-gray-800">GST Registration:</span> Jul 2017</p>
        <p><span className="font-medium text-gray-800">Legal Status:</span> Limited Company</p>
        <p><span className="font-medium text-gray-800">Annual Turnover:</span> 1.5 - 5 Cr</p>
        <p><span className="font-medium text-gray-800">Export Countries:</span> Nepal, Qatar</p>
      </div>
    </div>

    {/* ===== TRADE & MARKET ===== */}
    <div className="bg-white shadow-md rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-700">
        Trade & Market
      </h3>

      <div className="space-y-2 text-sm text-gray-600">
        <p><span className="font-medium text-gray-800">Export Percentage:</span> 20–40%</p>
      </div>
    </div>

    {/* ===== STATUTORY PROFILE ===== */}
    <div className="bg-white shadow-md rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-700">
        Statutory Profile
      </h3>

      <div className="space-y-2 text-sm text-gray-600">
        <p><span className="font-medium text-gray-800">IEC Code:</span> 031*****27</p>
        <p><span className="font-medium text-gray-800">TAN No:</span> NSKT0*****</p>
        <p><span className="font-medium text-gray-800">GST No:</span> 27********1Z6</p>
        <p><span className="font-medium text-gray-800">CIN No:</span> U51102MH****PTC****24</p>
      </div>
    </div>

    {/* ===== BANK DETAILS ===== */}
    <div className="bg-white shadow-md rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-700">
        Banking Details
      </h3>

      <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
        <li>HDFC Bank</li>
        <li>Axis Bank Ltd.</li>
        <li>HDFC Bank</li>
        <li>HDFC Bank Ltd.</li>
      </ul>
    </div>

    {/* ===== PAYMENT & SHIPMENT ===== */}
    <div className="bg-white shadow-md rounded-lg p-6 md:col-span-2">
      <h3 className="text-lg font-semibold mb-4 text-gray-700">
        Payment & Shipment Details
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
        <div>
          <p className="font-medium text-gray-800">Payment Mode:</p>
          <p>Cash, Credit Card, Cheque, DD, Online</p>
        </div>

        <div>
          <p className="font-medium text-gray-800">Shipment Mode:</p>
          <p>By Road, By Air, By Sea</p>
        </div>

        <div>
          <p className="font-medium text-gray-800">Customized Packaging:</p>
          <p>Yes</p>
        </div>
      </div>
    </div>

  </div>
</div>

    </div>
  );
};

export default About;