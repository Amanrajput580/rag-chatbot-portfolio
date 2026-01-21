import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-6 mt-12 rounded-t-xl shadow-inner text-center px-4">
      &copy; {new Date().getFullYear()} My RAG Chatbot. All rights reserved.
    </footer>
  );
}
