import express from "express";
import cors from "cors";


const app = express();
app.use(cors());
app.use(express.json());

let jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Corp",
    category: "Development",
    location: "Remote",
    description: "React developer needed"
  }
];

app.get("/jobs", (req, res) => {
  res.json(jobs);
});

app.post("/jobs", (req, res) => {
  const newJob = {
    id: Date.now(),
    ...req.body
  };
  jobs.push(newJob);
  res.status(201).json(newJob);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
