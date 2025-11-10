import React from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-white min-h-screen px-6 md:px-16 py-10">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-8">
        <span className="hover:text-black cursor-pointer">Home</span> /{" "}
        <span className="text-black font-medium">Contact</span>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col md:flex-row gap-8">

        {/* LEFT CONTACT INFO */}
        <div className="bg-white shadow-md border rounded-lg p-6 w-full md:w-1/3 space-y-6">
          {/* Call Us */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-red-500 text-white p-2 rounded-full">
                <FaPhoneAlt />
              </div>
              <h3 className="font-semibold text-lg">Call To Us</h3>
            </div>
            <p className="text-gray-600 text-sm">
              We are available 24/7, 7 days a week.
            </p>
            <p className="text-gray-800 text-sm font-medium mt-1">
              Phone: +8801611112222
            </p>
          </div>

          <hr className="border-gray-300" />

          {/* Write To Us */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-red-500 text-white p-2 rounded-full">
                <FaEnvelope />
              </div>
              <h3 className="font-semibold text-lg">Write To Us</h3>
            </div>
            <p className="text-gray-600 text-sm mb-2">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="text-gray-800 text-sm font-medium">
              Emails: customer@exclusive.com
            </p>
            <p className="text-gray-800 text-sm font-medium">
              Emails: support@exclusive.com
            </p>
          </div>
        </div>

        {/* RIGHT CONTACT FORM */}
        <div className="bg-white shadow-md border rounded-lg p-6 w-full md:w-2/3">
          <form className="space-y-4">
            {/* Inputs Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Your Name *"
                className="border border-gray-300 bg-gray-50 text-sm px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-red-400"
                required
              />
              <input
                type="email"
                placeholder="Your Email *"
                className="border border-gray-300 bg-gray-50 text-sm px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-red-400"
                required
              />
              <input
                type="tel"
                placeholder="Your Phone *"
                className="border border-gray-300 bg-gray-50 text-sm px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-red-400"
                maxLength={14}
                pattern="[0-9]{14}"
                required
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/\D/g, '').slice(0, 14);
                }}
              />
            </div>

            {/* Message Box */}
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full border border-gray-300 bg-gray-50 text-sm px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-red-400"
              required
            ></textarea>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-red-500 text-white text-sm px-6 py-2 rounded hover:bg-red-600 transition"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
