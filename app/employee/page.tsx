"use client";

import { useEffect, useState } from "react";

interface Job {
  id: string;
  title: string;
  department: string;
  description: string;
  skills: string[];
}

export default function EmployeePage() {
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
    <main className="min-h-screen bg-[#030712] text-white p-10">

      <h1 className="text-5xl font-black">
        Employee Dashboard
      </h1>

      <p className="mt-4 text-gray-400">
        Available Job Notifications
      </p>

      <div className="mt-10 space-y-6">

        {jobs.map((job) => (
          <div
            key={job.id}
            className="border border-white/10 rounded-3xl p-6"
          >

            <h2 className="text-2xl font-bold">
              {job.title}
            </h2>

            <p className="mt-2 text-cyan-300">
              {job.department}
            </p>

            <p className="mt-4 text-gray-300">
              {job.description}
            </p>

            <a
  href={`/job/${job.id}`}
  className="inline-block mt-6 rounded-xl bg-cyan-500 px-5 py-3 font-bold"
>
  View Job
</a>

          </div>
        ))}

      </div>

    </main>
  );
}