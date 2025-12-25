import React from "react";

export default function Hero() {
  return (
    <section className="bg-gray-100 py-16 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Dream Job</h1>
      <p className="text-gray-600 mb-8">Search jobs by title or company</p>

      <div className="flex justify-center">
        <input
          type="text"
          placeholder="Search jobs..."
          className="w-full max-w-md p-3 rounded-l border border-gray-300 focus:outline-none"
        />
        <button className="bg-blue-600 text-white px-6 rounded-r hover:bg-blue-700">
          Search
        </button>
      </div>
    </section>
  );
}
