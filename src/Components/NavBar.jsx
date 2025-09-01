import React from "react";
import logoImg from "../assets/4.svg";

export default function Navbar({ onSignOut, setIsModalOpen }) {
  return (
    <nav className="w-full bg-gray-100 text-gray-600 shadow-md px-6 py-4 flex justify-between items-center">
      <div className="flex justify-between items-center gap-2">
        <img src={logoImg} className="w-8" alt="logo" />
        <h1 className="text-gray-600 font-extrabold text-xl">
          MyNoteApp<span className="text-pink-400">!</span>
        </h1>
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-white rounded-2xl border border-pink-500 text-gray-600 hover:bg-pink-100 px-4 py-2 font-semibold transition"
        >
          Add Note
        </button>

        <button
          onClick={onSignOut}
          className="bg-pink-200 rounded-2xl border border-pink-500 text-gray-600 hover:bg-pink-100 px-4 py-2 font-semibold transition"
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
}
