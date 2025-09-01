import React from "react";
import { Outlet } from "react-router-dom";
import logoImg from "../../assets/1.svg";
import Footer from "../../Components/Footer";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-r from-pink-100 to-pink-200">

      <div className="w-[90%] mx-auto flex items-center border-2 my-16 relative rounded-2xl bg-white border-pink-300 shadow-lg">

        <div className="flex gap-2 absolute top-10 left-10 items-center">
          <h1 className="text-2xl font-extrabold text-pink-600">
            Note <span className="text-pink-400">Ap</span>p!
          </h1>
          <img src={logoImg} className="w-[40px]" alt="logo" />
        </div>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
