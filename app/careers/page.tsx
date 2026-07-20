"use client";

import { useEffect, useState } from "react";

interface Job {
  id: string;
  title: string;
  department: string;
  description: string;
  skills: string[];
}

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();

      setJobs(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8">
        Available Jobs
      </h1>

      <div className="space-y-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="border rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold">
              {job.title}
            </h2>

            <p className="mt-2">
              Department: {job.department}
            </p>

            <p className="mt-4">
              {job.description}
            </p>

            <div className="mt-4">
              <strong>Skills:</strong>

              <div>
                {job.skills.join(", ")}
              </div>
            </div>

            <button
              className="mt-6 border px-4 py-2 rounded"
            >
              View & Apply
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}