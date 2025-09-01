import React, { useState } from "react";
import registerImg from "../../../assets/2.svg";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../../../lib/schema/authsc";
import { signUp } from "../../../lib/API/AuthAPI";

export default function Register() {
  const [isloading, setisloading] = useState(false);
  const [error, seterror] = useState(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onChange", resolver: zodResolver(schema) });

  async function handelRegister(data) {
  setisloading(true);
  seterror(null);
  try {
    const res = await signUp(data);
    console.log("Signed up ✅", res);
    navigate("/login"); 
  } catch (err) {
    console.error(err);
    seterror(err.msg || "Sign up failed");
  } finally {
    setisloading(false);
  }
}


  return (
    <div className="flex flex-col md:flex-row justify-center items-center w-full min-h-screen bg-pink-50 p-4">
      <div className="mb-8 md:mb-0 md:mr-12 flex justify-center">
        <img
          src={registerImg}
          className="w-[120px] sm:w-[150px] md:w-[200px] pt-16"
          alt="register"
        />
      </div>

      <div className="w-full max-w-md sm:max-w-lg md:w-[40%] py-8 px-6 sm:px-12 border-2 border-pink-300 bg-white shadow-lg rounded-2xl">
        <h1 className="text-pink-600 font-extrabold text-2xl sm:text-3xl text-center">
          Sign Up
        </h1>

        <form
          onSubmit={handleSubmit(handelRegister)}
          className="mt-6 space-y-4 sm:space-y-6"
        >
          <div>
            <input
              {...register("name")}
              placeholder="Name"
              type="text"
              className="py-3 px-4 sm:px-6 w-full bg-pink-100 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("email")}
              placeholder="Email"
              type="email"
              className="py-3 px-4 sm:px-6 w-full bg-pink-100 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("password")}
              placeholder="Password"
              type="password"
              className="py-3 px-4 sm:px-6 w-full bg-pink-100 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("age")}
              placeholder="Age"
              type="number"
              className="py-3 px-4 sm:px-6 w-full bg-pink-100 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.age && (
              <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>
            )}
          </div>

          <div>
            <input
              {...register("phone")}
              placeholder="Phone"
              type="tel"
              className="py-3 px-4 sm:px-6 w-full bg-pink-100 rounded-lg border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isloading}
            className="rounded-lg py-3 bg-pink-500 hover:bg-pink-600 transition w-full text-white font-bold shadow-md flex justify-center items-center gap-2"
          >
            {isloading && (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            )}
            {isloading ? "Signing Up..." : "Sign Up"}
          </button>

          {error && <p className="text-red-500 text-center">{error}</p>}

          <p className="text-center mt-4 text-pink-600 text-sm sm:text-base">
            Already have an account?{" "}
            <Link to="/login" className="underline hover:text-pink-800 font-bold">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
