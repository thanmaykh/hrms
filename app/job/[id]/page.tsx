"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

interface Job {
  id: string;
  title: string;
  department: string;
  description: string;
  skills: string[];
}

export default function JobDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const res = await fetch("/api/jobs");

      if (!res.ok) {
        throw new Error("Failed to fetch jobs");
      }

      const jobs = await res.json();

      const jobId =
        typeof params.id === "string"
          ? params.id
          : Array.isArray(params.id)
          ? params.id[0]
          : "";

      const foundJob = jobs.find(
        (j: Job) => j.id === jobId
      );

      if (!foundJob) {
        router.push("/employee");
        return;
      }

      setJob(foundJob);

    } catch (error) {
      console.log(error);
      router.push("/employee");

    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#030712] text-white">
        <h1 className="text-3xl font-black">
          Loading Job...
        </h1>
      </main>
    );
  }

  if (!job) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#030712] text-white">
        <h1 className="text-3xl font-black">
          Job Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#030712] text-white px-8 py-12">

      <div className="mx-auto max-w-5xl">

        <div className="rounded-[32px] border border-cyan-500/20 bg-white/5 p-10 backdrop-blur-xl">

          <h1 className="text-5xl font-black">
            {job.title}
          </h1>

          <p className="mt-4 text-xl text-cyan-300">
            {job.department}
          </p>

          <div className="mt-10">

            <h2 className="text-3xl font-bold">
              Job Description
            </h2>

            <p className="mt-4 text-lg leading-8 text-gray-300">
              {job.description}
            </p>

          </div>

          <div className="mt-10">

            <h2 className="text-3xl font-bold">
              Required Skills
            </h2>

            <div className="mt-5 flex flex-wrap gap-3">

              {job.skills.map(
                (skill, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-cyan-500/20 px-4 py-2 text-cyan-300"
                  >
                    {skill}
                  </span>
                )
              )}

            </div>

          </div>

          <button
            onClick={() => {

              localStorage.setItem(
                "selectedJob",
                JSON.stringify(job)
              );

              router.push(
                "/resume-analyzer"
              );
            }}
            className="mt-12 rounded-2xl bg-gradient-to-r from-cyan-400 to-purple-500 px-10 py-5 text-xl font-black text-white"
          >
            Upload Resume & Apply
          </button>

        </div>

      </div>

    </main>
  );
}