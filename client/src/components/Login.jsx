import React from "react";

function LoginPage() {
  return (
    <div className="flex items-center justify-center px-5 py-5 min-h-screen bg-gray-100">
      <div className="bg-gray-100 text-gray-500 rounded-3xl w-full overflow-hidden shadow-lg md:flex">
        {/* Left Image */}
        <div className="hidden md:block w-1/2 bg-indigo-500 py-10 px-10">
          <img
            src="public\login.jpg"
            alt="Placeholder"
            className="object-cover w-full h-full rounded-xl"
          />
        </div>

        {/* Right Login Form */}
        <div className="w-full md:w-1/2 py-10 px-5 md:px-10">
          <div className="text-center mb-10">
            <h1 className="font-bold text-3xl text-gray-900">LOGIN</h1>
            <p>Enter your credentials to login</p>
          </div>

          <form action="#" method="POST">
            {/* Username */}
            <div className="mb-5">
              <label htmlFor="username" className="text-xs font-semibold px-1">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                className="w-full py-2 px-3 rounded-lg border-2 border-gray-200 outline-none focus:border-indigo-500 mt-1"
                placeholder="Your username"
              />
            </div>

            {/* Password */}
            <div className="mb-5">
              <label htmlFor="password" className="text-xs font-semibold px-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                className="w-full py-2 px-3 rounded-lg border-2 border-gray-200 outline-none focus:border-indigo-500 mt-1"
                placeholder="************"
              />
            </div>

            {/* Remember Me */}
            <div className="mb-5 flex items-center">
              <input
                type="checkbox"
                id="remember"
                name="remember"
                className="text-indigo-500"
              />
              <label htmlFor="remember" className="ml-2 text-gray-600">
                Remember Me
              </label>
            </div>

            {/* Login Button */}
            <div className="mb-5">
              <button className="block w-full max-w-xs mx-auto bg-indigo-500 hover:bg-indigo-700 focus:bg-indigo-700 text-white rounded-lg px-3 py-3 font-semibold">
                LOGIN
              </button>
            </div>
          </form>

          {/* Sign Up Link */}
          <div className="mt-5 text-center text-indigo-500">
            <a href="#" className="hover:underline">
              Don't have an account? Sign Up
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
