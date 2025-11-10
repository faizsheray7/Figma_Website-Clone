import React from "react";
import { Link } from "react-router-dom";
import sideImg from "../../assets/sideImg.png"; 

const Login = () => {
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
          <h2 className="text-2xl font-semibold mb-2">Log in to Exclusive</h2>
          <p className="text-gray-500 text-sm mb-6">
            Enter your details below
          </p>

          {/* Login Form */}
          <form className="flex flex-col space-y-4">
            {/* Email */}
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
            <div className="flex items-center justify-between mt-4">
              <button
                type="submit"
                className="bg-red-500 text-white py-2 px-8 rounded-md hover:bg-red-600 transition"
              >
                Log in
              </button>

              <a
                href="#"
                className="text-red-500 hover:underline text-sm font-medium"
              >
                Forget Password?
              </a>
            </div>
              <p className="text-center">Don't have account? <Link
                              to="/Signup"
                              className="text-black-500  underline hover:underline text-sm font-medium "
                            >Sign up
                            </Link></p>
          </form>
        </div>
      </div>
    </div>
    </>
  );
};

export default Login;
