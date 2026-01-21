import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 text-center">
      <div className="container mx-auto max-w-lg">
        <h2 className="text-3xl font-bold mb-8">Contact Me</h2>
        <p className="mb-6">Have questions or want to collaborate? Reach out!</p>
        <form className="flex flex-col space-y-4">
          <input type="text" placeholder="Your Name" className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          <input type="email" placeholder="Your Email" className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          <textarea placeholder="Message" className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
          <button type="submit" className="bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors">Send Message</button>
        </form>
      </div>
    </section>
  );
}
