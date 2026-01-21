import React from "react";
import { FaRobot, FaBolt, FaDatabase } from "react-icons/fa";

export default function Features() {
  const features = [
    { icon: <FaRobot size={30} />, title: "Intelligent Responses", desc: "Provides accurate, context-aware answers to user queries." },
    { icon: <FaBolt size={30} />, title: "Fast Performance", desc: "Real-time responses with minimal delay using Ollama's model." },
    { icon: <FaDatabase size={30} />, title: "Knowledge Integration", desc: "Accesses multiple sources for accurate information." },
  ];

  return (
    <section id="features" className="py-20 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {features.map((f, i) => (
            <div key={i} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow hover:scale-105 hover:shadow-xl transition-transform duration-500">
              <div className="mb-4">{f.icon}</div>
              <h3 className="font-bold text-xl mb-2">{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
