const API_URL = "http://localhost:5000";

export async function getJobs() {
  const res = await fetch(`${API_URL}/jobs`);
  if (!res.ok) throw new Error("Failed to fetch jobs");
  return res.json();
}

export async function postJob(job) {
  const res = await fetch(`${API_URL}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(job)
  });
  if (!res.ok) throw new Error("Failed to post job");
  return res.json();
}
