"use client";

import { useEffect, useState } from "react";

import RoleGuard from "@/components/RoleGuard";

interface Job {
  id: string;
  title: string;
  department: string;
  description: string;
  skills: string[];
  createdAt: string;
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);

  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");

  const [loading, setLoading] = useState(false);

  const fetchJobs = async () => {
    const res = await fetch("/api/jobs");
    const data = await res.json();

    setJobs(data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const createJob = async () => {
    if (
      !title ||
      !department ||
      !description ||
      !skills
    ) {
      alert("Please fill all fields");
      return;
    }

    if (loading) return;

    setLoading(true);

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title,
          department,
          description,
          skills: skills
            .split(",")
            .map((s) => s.trim()),
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Job created successfully");

        setTitle("");
        setDepartment("");
        setDescription("");
        setSkills("");

        fetchJobs();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <RoleGuard
      allowedRoles={[
        "Admin",
        "Recruiter",
        "Employee",
      ]}
    >
      <main className="min-h-screen bg-[#030712] text-white px-8 py-10">

        <div className="max-w-7xl mx-auto">

          <h1 className="text-5xl font-black mb-4">
            Job Management
          </h1>

          <p className="text-gray-400 text-xl mb-10">
            Create and manage job openings
          </p>

          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">

            <h2 className="text-3xl font-bold mb-6">
              Create New Job
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <input
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                placeholder="Job Title"
                className="bg-[#111827] border border-white/10 rounded-2xl px-5 py-4"
              />

              <input
                value={department}
                onChange={(e) =>
                  setDepartment(
                    e.target.value
                  )
                }
                placeholder="Department"
                className="bg-[#111827] border border-white/10 rounded-2xl px-5 py-4"
              />

            </div>

            <textarea
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              placeholder="Job Description"
              rows={5}
              className="w-full mt-6 bg-[#111827] border border-white/10 rounded-2xl px-5 py-4"
            />

            <input
              value={skills}
              onChange={(e) =>
                setSkills(e.target.value)
              }
              placeholder="Skills (React, Node.js, AI, SQL)"
              className="w-full mt-6 bg-[#111827] border border-white/10 rounded-2xl px-5 py-4"
            />

            <button
              onClick={createJob}
              disabled={loading}
              className="mt-8 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 font-bold text-lg"
            >
              {loading ? "Creating..." : "Create Job"}
            </button>

          </div>

          <div className="mt-12">

            <h2 className="text-3xl font-bold mb-8">
              Active Jobs
            </h2>

            <div className="grid lg:grid-cols-2 gap-6">

              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
                >
                  <h3 className="text-2xl font-bold">
                    {job.title}
                  </h3>

                  <p className="text-cyan-400 mt-2">
                    {job.department}
                  </p>

                  <p className="text-gray-300 mt-4 leading-8">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-6">

                    {job.skills.map(
                      (skill, index) => (
                        <span
                          key={index}
                          className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full"
                        >
                          {skill}
                        </span>
                      )
                    )}

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

      </main>
    </RoleGuard>
  );
}