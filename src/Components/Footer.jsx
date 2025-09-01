import React from "react";
import logoImg from "../assets/1.svg";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600 py-6 mt-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center md:items-start">
         <div className="flex items-center gap-2 justify-center md:justify-end">
          <img src={logoImg} className="w-8" alt="logo" />
          <span className="font-bold text-gray-600">MyNoteApp</span>
        </div>

        <div className="mb-4 md:mb-0 text-center md:text-left">
          <p className="text-sm">&copy; 2025 MyNoteApp. All rights reserved.</p>
        </div>

        <div className="mb-4 md:mb-0 text-center">
          <p className="text-sm">Contact: info@MyNoteApp.com</p>
          <p className="text-sm">Phone: +20 123 456 789</p>
        </div>

      </div>
    </footer>
  );
}
