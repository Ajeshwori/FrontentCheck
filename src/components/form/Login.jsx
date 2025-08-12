import React from "react";
import Navbar from "../global/navbar";

const Login = () => {
  return (
    <>
      <Navbar />
      <div className="flex items-center justify-center h-[90vh]">
        <div className="w-[45%] border border-gray-400 px-20 py-14 shadow-lg rounded-md shadow-gray-400">
          <h1 className="mb-5 font-bold text-4xl text-center">Login</h1>

          <form className="w-full space-y-4">
            <div className="flex flex-col">
              <label htmlFor="email">Email</label>
              <input
                type="text"
                id="email"
                placeholder="Email"
                className="border border-gray-400 rounded-md px-2 py-2"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Password"
                className="border border-gray-400 rounded-md px-2 py-2"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-500 text-white rounded-lg py-2 w-full"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
