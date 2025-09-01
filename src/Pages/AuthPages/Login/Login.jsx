import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import loginimg from "../../../assets/4.svg";
import { logIn } from "../../../lib/API/AuthAPI";
import { Logschema } from "../../../lib/schema/authsc";

export default function Login() {
  const [isloading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const {
    register: formRegister,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: zodResolver(Logschema),
  });

  // Corrected function name
  async function handleLogin(data) {
    setIsLoading(true);
    setError(null);
    try {
      const res = await logIn(data); 
      localStorage.setItem("token", res.token);
      console.log("Logged in ✅", res.token);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError(err.msg || "Login failed");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col md:flex-row justify-center items-center w-full min-h-screen bg-pink-50 p-4">
      {/* Image Section */}
      <div className="mb-8 md:mb-0 md:mr-12 flex justify-center">
        <img
          src={loginimg}
          className="w-[200px] sm:w-[250px] md:w-[300px]"
          alt="login"
        />
      </div>

      {/* Form Section */}
      <div className="w-full max-w-md sm:max-w-lg md:w-[40%] py-8 px-6 sm:px-12 border-2 border-pink-300 bg-white shadow-lg rounded-2xl">
        <h1 className="text-pink-600 font-extrabold text-2xl sm:text-3xl text-center">
          Login
        </h1>

        <form onSubmit={handleSubmit(handleLogin)} className="mt-6 space-y-4 sm:space-y-6">
          <div>
            <input
              placeholder="Email"
              type="email"
              {...formRegister("email")}
              className="py-3 px-4 sm:px-6 w-full bg-pink-100 text-pink-800 placeholder-pink-400 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <input
              placeholder="Password"
              type="password"
              {...formRegister("password")}
              className="py-3 px-4 sm:px-6 w-full bg-pink-100 text-pink-800 placeholder-pink-400 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>

          {error && <p className="text-red-500 text-center">{error}</p>}

          <button
            type="submit"
            disabled={isloading}
            className="rounded-lg py-3 bg-pink-500 hover:bg-pink-600 transition w-full text-white font-bold shadow-md flex items-center justify-center gap-2"
          >
            {isloading && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            )}
            {isloading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center mt-4 text-pink-600 text-sm sm:text-base">
            Don’t have an account?{" "}
            <Link to="/register" className="underline hover:text-pink-800 font-bold">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
