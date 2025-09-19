import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <div className=" md:flex md:gap-6">
        <Sidebar />
        <section className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </section>
      </div>
    </div>
  );
}
