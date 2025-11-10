import React from "react";
import sideImg from "../../assets/sideImg.png"; 
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <>

    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Left Image Section */}
      <div className="md:w-1/2 bg-[#EAF6FA] flex items-center justify-center p-6">
        <img
          src={sideImg}
          alt="Shopping illustration"
          className="w-full max-w-md object-contain"
        />
      </div>

      {/* Right Form Section */}
      <div className="md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          {/* Title */}
          <h2 className="text-2xl font-semibold mb-2">Create an account</h2>
          <p className="text-gray-500 text-sm mb-6">
            Enter your details below
          </p>

          {/* Login Form */}
          <form className="flex flex-col space-y-4">
            {/* Email */}
            <input
              type="text"
              placeholder="Name"
              className="border-b border-gray-300 focus:outline-none focus:border-gray-600 py-2"
            />
            <input
              type="email"
              placeholder="Email or Phone Number"
              className="border-b border-gray-300 focus:outline-none focus:border-gray-600 py-2"
            />

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              className="border-b border-gray-300 focus:outline-none focus:border-gray-600 py-2"
            />

            {/* Buttons Row */}
            <div className="flex items-center justify-between mt-4 gap-4 ">
              <button
                type="submit"
                className="bg-red-500 text-white py-2 px-8 rounded-md hover:bg-red-600 transition"
              >
                Create Account
              </button>
              <button
              type="button"
              className="flex  items-center justify-center border border-gray-400 py-[8px] px-[10px] rounded-md hover:bg-gray-300 transition"
            >
              <FcGoogle className="text-xl mr-2" /> Sign up with Google
            </button>
            </div>

                <p className="text-center">Already have account? <Link
                to="/Login"
                className="text-black-500  underline hover:underline text-sm font-medium "
              >Login
              </Link></p>
              
          </form>
        </div>
      </div>
    </div>
    </>
  );
};

export default Signup;
