import React from "react";

export default function Header() {
  return (
    <header className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold text-blue-600">JobBoard</div>
      <nav className="space-x-6">
        <a href="#" className="hover:text-blue-600">Home</a>
        <a href="#" className="hover:text-blue-600">Jobs</a>
        <a href="#" className="hover:text-blue-600">Contact</a>
      </nav>
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Post a Job
      </button>
    </header>
  );
}
