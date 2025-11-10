import React from "react";
import banner from "../../assets/heroimage.png";
import category1 from "../../assets/phone.webp";
import category2 from "../../assets/controller.png";
import category3 from "../../assets/chair.png";
import category4 from "../../assets/camera.png";
import product1 from "../../assets/controller.png";
import product2 from "../../assets/keyboard.png";
import product3 from "../../assets/led.png";
import product4 from "../../assets/chair.png";
import saleBanner from "../../assets/speaker.png";
import best1 from "../../assets/jacket.png";
import best2 from "../../assets/bag.png";
import best3 from "../../assets/cooler.png";
import best4 from "../../assets/cupboard.png";

const Home = () => {
  return (
    <div className="font-sans bg-white">
      {/* Hero Section */}
      <section className="w-full bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
          <div className="space-y-5 max-w-lg">
            <h2 className="text-3xl font-bold text-gray-900 leading-tight">
              Up to 50% Off On Electronics
            </h2>
            <p className="text-gray-600">
              Discover the latest gadgets and accessories at exclusive prices.
            </p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md">
              Shop Now
            </button>
          </div>
          <img src={banner} alt="Hero" className="w-full md:w-1/2 mt-8 md:mt-0" />
        </div>
      </section>

      {/* Category Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold mb-6">Browse By Category</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-gray-100 rounded-lg p-4 flex flex-col items-center hover:shadow-lg cursor-pointer">
            <img src={category1} alt="Category" className="w-24 h-24 object-contain" />
            <p className="mt-2 text-gray-700 font-medium">Cellphones</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 flex flex-col items-center hover:shadow-lg cursor-pointer">
            <img src={category2} alt="Category" className="w-24 h-24 object-contain" />
            <p className="mt-2 text-gray-700 font-medium">Gaming</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 flex flex-col items-center hover:shadow-lg cursor-pointer">
            <img src={category3} alt="Category" className="w-24 h-24 object-contain" />
            <p className="mt-2 text-gray-700 font-medium">Furniture</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-4 flex flex-col items-center hover:shadow-lg cursor-pointer">
            <img src={category4} alt="Category" className="w-24 h-24 object-contain" />
            <p className="mt-2 text-gray-700 font-medium">Cameras</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold mb-6">Featured Products</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[product1, product2, product3, product4].map((img, i) => (
            <div
              key={i}
              className="border rounded-lg p-4 hover:shadow-lg cursor-pointer"
            >
              <img src={img} alt="Product" className="w-full h-48 object-contain mb-3" />
              <p className="font-semibold text-gray-800">Product Name</p>
              <p className="text-red-500 font-bold mt-1">$99.99</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sale Section */}
      <section className="w-full bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <img src={saleBanner} alt="Sale Banner" className="w-full md:w-1/2 rounded-lg" />
          <div className="mt-6 md:mt-0 md:ml-10 space-y-4">
            <h3 className="text-3xl font-bold text-gray-900">
              Enjoy Your Music with Style
            </h3>
            <p className="text-gray-600">
              Get top-quality headphones and speakers at discounted prices.
            </p>
            <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md">
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold mb-6">Best Selling Products</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[best1, best2, best3, best4].map((img, i) => (
            <div
              key={i}
              className="border rounded-lg p-4 hover:shadow-lg cursor-pointer"
            >
              <img src={img} alt="Best Product" className="w-full h-48 object-contain mb-3" />
              <p className="font-semibold text-gray-800">Top Product</p>
              <p className="text-red-500 font-bold mt-1">$149.99</p>
            </div>
          ))}
        </div>
      </section>

     
    </div>
  );
};

export default Home;
