import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../../Components/NavBar";
import Footer from "../../Components/Footer";

export default function MainLayout() {
  const navigate = useNavigate();

  function handleSignOut() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  function handleAddNote() {
    console.log("Add Note clicked!");
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
