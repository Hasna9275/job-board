import React, { useEffect, useState } from "react";
import { getJobs } from "../services/api";
import JobCard from "./JobCard";

export default function JobList({ refresh }) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    console.log("Fetching jobs from backend...");
    getJobs()
      .then((data) => {
        console.log("Jobs fetched:", data);
        setJobs(data || []); 
      })
      .catch((err) => {
        console.error("Failed to fetch jobs:", err);
        setJobs([]); 
      });
  }, [refresh]);

  const [filter, setFilter] = useState("All");
  const categories = ["All", "Design", "Development", "Marketing"];
  const filteredJobs = filter === "All" ? jobs : jobs.filter(job => job.category === filter);

  return (
    <section className="py-12 px-6">
      <h2 className="text-2xl font-bold mb-4">Available Jobs</h2>

      <div className="mb-6 space-x-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded ${
              filter === cat ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {Array.isArray(filteredJobs) && filteredJobs.length > 0 ? (
          filteredJobs.map(job => <JobCard key={job.id} job={job} />)
        ) : (
          <p className="text-gray-500">No jobs available.</p>
        )}
      </div>
    </section>
  );
}
