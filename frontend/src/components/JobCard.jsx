import React from "react";

export default function JobCard({ job }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <h3 className="text-xl font-bold mb-1">{job.title}</h3>
      <p className="text-gray-600">{job.company}</p>
      <p className="text-gray-500 text-sm">{job.category} • {job.location}</p>
      <p className="mt-2 text-gray-700">{job.description}</p>
    </div>
  );
}
