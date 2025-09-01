import React from "react";
import notFoundImg from "../../assets/5.svg"; // ✅ correct relative path

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <img src={notFoundImg} alt="Not Found" className="w-80 h-80 mb-4" />
      <h1 className="text-2xl font-bold mb-2  text-fuchsia-600">Page Not Found</h1>
      <h1 className="text-2xl font-bold mb-2 text-fuchsia-600">404 Not Found</h1>
      <p className="text-gray-600">Sorry, the page you are looking for does not exist.</p>
    </div>
  );
}
