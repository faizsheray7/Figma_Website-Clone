import React from "react";
import sideImage from "../../assets/aboutimg.png"
import imageone from "../../assets/image46.png"
import imageTwo from "../../assets/image51.png"
import imagethree from "../../assets/image47.png"



const About = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}


      {/* Breadcrumb */}
      <div className="px-10 py-3 text-sm text-gray-500">
        Home / <span className="text-black font-medium">About</span>
      </div>

      {/* Our Story Section */}
      <section className="flex flex-col md:flex-row items-center px-10 md:px-20 py-10 gap-10">
        {/* Text */}
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-3xl font-bold">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">

            Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region.

          </p>
          <p className="text-gray-600 leading-relaxed">
            Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.
          </p>
        </div>

        {/* Image */}
        <div className="md:w-1/2">
          <img
            src={sideImage}
            alt="Our Story"
            className="rounded-lg w-full object-cover"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 px-10 md:px-20 py-10 text-center">
        <div className="border rounded-lg py-5">
          <h3 className="text-2xl font-bold">10.5k</h3>
          <p className="text-gray-600 text-sm">Sellers active on our site</p>
        </div>
        <div className="border rounded-lg py-5 bg-red-500 text-white">
          <h3 className="text-2xl font-bold">33k</h3>
          <p className="text-sm">Monthly product sales</p>
        </div>
        <div className="border rounded-lg py-5">
          <h3 className="text-2xl font-bold">45.5k</h3>
          <p className="text-gray-600 text-sm">Customer active in our site</p>
        </div>
        <div className="border rounded-lg py-5">
          <h3 className="text-2xl font-bold">25k</h3>
          <p className="text-gray-600 text-sm">Annual gross sales in our site</p>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-10 md:px-20 py-10 bg-gray-50">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            { name: "Tom Cruise", role: "Founder & Chairman", img: imageone },
            { name: "Emma Watson", role: "Managing Director", img: imageTwo },
            { name: "Will Smith", role: "Product Designer", img: imagethree },
          ].map((member) => (
            <div key={member.name} className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
              <img src={member.img} alt={member.name} className="w-[260px] h-[300px] object-fit rounded-lg mb-4" />
              <h3 className="text-lg font-bold">{member.name}</h3>
              <p className="text-gray-600 text-sm">{member.role}</p>
              <div className="flex justify-center space-x-4 mt-3 text-gray-500 text-xl">
                <i className="ri-twitter-line"></i>
                <i className="ri-linkedin-line"></i>
                <i className="ri-instagram-line"></i>
              </div>
            </div>
          ))}
        </div>
      </section>


    </div>
  );
};

export default About;
