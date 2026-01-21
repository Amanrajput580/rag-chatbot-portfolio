import React from "react";

export default function HowItWorks() {
  const steps = [
    "User sends a message via the chatbot interface.",
    "The chatbot processes the query using the RAG model.",
    "It returns accurate and context-aware responses in real-time.",
  ];

  return (
    <section id="how" className="py-20 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-4">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">How It Works</h2>
        <ol className="list-decimal list-inside max-w-xl mx-auto space-y-4 text-lg">
          {steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </div>
    </section>
  );
}
