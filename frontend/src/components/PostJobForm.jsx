import React, { useState } from "react";
import { postJob } from "../services/api";

export default function PostJobForm({ onJobAdded }) {
  const [form, setForm] = useState({
    title: "",
    company: "",
    category: "Development",
    location: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await postJob(form);  
    onJobAdded();        
    setForm({
      title: "",
      company: "",
      category: "Development",
      location: "",
      description: ""
    });
  };

  return (
    <section className="py-12 px-6 bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">Post a New Job</h2>
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Job Title"
          className="w-full p-3 border rounded"
          required
        />
        <input
          type="text"
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Company Name"
          className="w-full p-3 border rounded"
          required
        />
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full p-3 border rounded"
        >
          <option>Design</option>
          <option>Development</option>
          <option>Marketing</option>
        </select>
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full p-3 border rounded"
          required
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Job Description"
          className="w-full p-3 border rounded"
          rows={4}
          required
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          Post Job
        </button>
      </form>
    </section>
  );
}
