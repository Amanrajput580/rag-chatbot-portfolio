import React, { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl md:text-3xl font-bold text-white hover:text-yellow-300 transition-colors cursor-pointer">
          RAG Chatbot
        </h1>

        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-6 text-white font-medium">
          <a href="#features" className="hover:text-yellow-300 transition-colors">Features</a>
          <a href="#benefits" className="hover:text-yellow-300 transition-colors">Benefits</a>
          <a href="#how" className="hover:text-yellow-300 transition-colors">How it Works</a>
          <a href="#testimonials" className="hover:text-yellow-300 transition-colors">Testimonials</a>
          <a href="#contact" className="hover:text-yellow-300 transition-colors">Contact</a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-indigo-600 text-white flex flex-col space-y-2 py-4 px-6">
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#benefits" onClick={() => setMenuOpen(false)}>Benefits</a>
          <a href="#how" onClick={() => setMenuOpen(false)}>How it Works</a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      )}
    </header>
  );
}
