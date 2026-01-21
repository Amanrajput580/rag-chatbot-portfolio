import React from "react";

export default function Benefits() {
  const benefits = [
    "Save time with instant and accurate answers.",
    "Improve decision making with reliable information.",
    "Easy to integrate and use in various applications.",
  ];

  return (
    <section id="benefits" className="py-20 text-center px-4">
      <h2 className="text-3xl font-bold mb-10">Benefits</h2>
      <ul className="max-w-xl mx-auto space-y-4 text-lg">
        {benefits.map((b, i) => (
          <li key={i} className="bg-indigo-100 dark:bg-indigo-700 rounded-lg p-4 transform transition-all duration-500 hover:translate-y-[-5px]">
            {b}
          </li>
        ))}
      </ul>
    </section>
  );
}
