import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

// Import your images
import qrCode from "../../assets/Qr.png";
import googlePlay from "../../assets/Google-play.png";
import appStore from "../../assets/AppStore.png";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-6 md:px-16">
      {/* Top Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
        
        {/* Exclusive Column */}
        <div>
          <h3 className="text-lg font-bold mb-3">Exclusive</h3>
          <p className="mb-2">Subscribe</p>
          <p className="text-gray-400 text-sm mb-3">
            Get 10% off your first order
          </p>
          <div className="flex border border-gray-500 rounded-md overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent text-sm px-3 py-2 outline-none w-full"
            />
            <button className="bg-gray-700 px-3 hover:bg-gray-600 transition">
              ➤
            </button>
          </div>
        </div>

        {/* Support Column */}
        <div>
          <h3 className="text-lg font-bold mb-3">Support</h3>
          <p className="text-gray-400 text-sm">
            111 Bijoy sarani, Dhaka, <br /> DH 1515, Bangladesh.
          </p>
          <p className="text-gray-400 text-sm mt-3">exclusive@gmail.com</p>
          <p className="text-gray-400 text-sm">+88015-88888-9999</p>
        </div>

        {/* Account Column */}
        <div>
          <h3 className="text-lg font-bold mb-3">Account</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white">My Account</a></li>
            <li><a href="#" className="hover:text-white">Login / Register</a></li>
            <li><a href="#" className="hover:text-white">Cart</a></li>
            <li><a href="#" className="hover:text-white">Wishlist</a></li>
            <li><a href="#" className="hover:text-white">Shop</a></li>
          </ul>
        </div>

        {/* Quick Link Column */}
        <div>
          <h3 className="text-lg font-bold mb-3">Quick Link</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Terms Of Use</a></li>
            <li><a href="#" className="hover:text-white">FAQ</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Download App Column */}
        <div>
          <h3 className="text-lg font-bold mb-3">Download App</h3>
          <p className="text-gray-400 text-xs mb-3">Save $3 with App New User Only</p>
          <div className="flex items-center gap-3 mb-4">
            <img src={qrCode} alt="QR Code" className="w-20 h-20" />
            <div className="flex flex-col gap-2">
              <img src={googlePlay} alt="Google Play" className="w-28 cursor-pointer" />
              <img src={appStore} alt="App Store" className="w-28 cursor-pointer" />
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 text-gray-400 text-lg">
            <a href="#" className="hover:text-white"><FaFacebookF /></a>
            <a href="#" className="hover:text-white"><FaTwitter /></a>
            <a href="#" className="hover:text-white"><FaInstagram /></a>
            <a href="#" className="hover:text-white"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-800 pt-5">
        © Copyright Rimel 2022. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
