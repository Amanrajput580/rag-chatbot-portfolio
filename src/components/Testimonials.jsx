import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    { name: "Alice", feedback: "This chatbot helped me save hours of work. Highly recommended!" },
    { name: "Bob", feedback: "The responses are fast and accurate. Excellent tool!" },
    { name: "Charlie", feedback: "Integration was super easy and the interface is very intuitive." },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Testimonials</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow hover:scale-105 transition-transform duration-500">
              <FaQuoteLeft className="text-indigo-500 mb-4" />
              <p className="italic mb-4">"{t.feedback}"</p>
              <h4 className="font-bold">{t.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
