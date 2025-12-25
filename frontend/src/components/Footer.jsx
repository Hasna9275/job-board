import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 px-6 mt-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between">
    
        <div className="mb-6 md:mb-0">
          <h3 className="text-lg font-bold mb-2">Contact Us</h3>
          <p>Email: info@jobboard.com</p>
          <p>Phone: +1 234 567 890</p>
        </div>

        <div className="mb-6 md:mb-0">
          <h3 className="text-lg font-bold mb-2">Links</h3>
          <ul>
            <li><a href="#" className="hover:text-blue-400">Home</a></li>
            <li><a href="#" className="hover:text-blue-400">Jobs</a></li>
            <li><a href="#" className="hover:text-blue-400">Contact</a></li>
          </ul>
        </div>


        <div>
          <h3 className="text-lg font-bold mb-2">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-400">Facebook</a>
            <a href="#" className="hover:text-blue-400">Twitter</a>
            <a href="#" className="hover:text-blue-400">LinkedIn</a>
          </div>
        </div>
      </div>

      <p className="text-center mt-6 text-gray-400 text-sm">
        &copy; 2025 JobBoard. All rights reserved.
      </p>
    </footer>
  );
}
