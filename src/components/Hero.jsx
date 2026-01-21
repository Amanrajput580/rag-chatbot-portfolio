import React from "react";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-center px-4">
      <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 animate-fadeIn">
        Meet My <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-red-500">RAG Chatbot</span>
      </h1>
      <p className="text-base sm:text-lg md:text-2xl max-w-xl animate-fadeIn delay-200">
        A Retrieval-Augmented Generation chatbot built with Ruby, Sinatra & Ollama's Qwen3 model.
        It provides intelligent, context-aware conversations to assist users efficiently.
      </p>
    </section>
  );
}
