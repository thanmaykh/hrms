"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";
import RoleGuard from "@/components/RoleGuard";

interface Application {
  id: string;
  applicant: string;
  email: string;
  score: number;
  matchScore: number;
  createdAt: string;

  job: {
    title: string;
    department: string;
  };
}

export default function ApplicationsPage() {

  const [applications, setApplications] =
    useState<Application[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {

    try {

      const res =
        await fetch("/api/applications");

      const data =
        await res.json();

      setApplications(data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  return (

    <RoleGuard
      allowedRoles={[
        "Admin",
        "Recruiter",
      ]}
    >

      <Sidebar />

      <main className="min-h-screen bg-[#030712] text-white lg:ml-[290px]">

        <div className="p-10">

          <h1 className="text-5xl font-black">
            Applications
          </h1>

          <p className="mt-3 text-gray-400">
            Review all submitted job applications
          </p>

          {loading ? (

            <div className="mt-10">
              Loading applications...
            </div>

          ) : applications.length === 0 ? (

            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8">
              No applications found.
            </div>

          ) : (

            <div className="mt-10 grid gap-6">

              {applications.map(
                (app) => (

                  <div
                    key={app.id}
                    className="rounded-3xl border border-white/10 bg-white/5 p-8"
                  >

                    <h2 className="text-2xl font-black text-cyan-300">
                      {app.applicant}
                    </h2>

                    <p className="mt-2 text-gray-300">
                      {app.email}
                    </p>

                    <p className="mt-4 text-cyan-300 font-bold">
                      Applied For: {app.job?.title}
                    </p>

                    <p className="text-gray-400">
                      Department: {app.job?.department}
                    </p>

                    <div className="mt-6 grid gap-4 md:grid-cols-2">

                      <div className="rounded-2xl bg-cyan-500/10 p-4">

                        <p className="text-gray-400">
                          Technical Score
                        </p>

                        <h3 className="mt-2 text-3xl font-black text-cyan-300">
                          {app.score}
                        </h3>

                      </div>

                      <div className="rounded-2xl bg-purple-500/10 p-4">

                        <p className="text-gray-400">
                          Match Percentage
                        </p>

                        <h3 className="mt-2 text-3xl font-black text-purple-300">
                          {app.matchScore}%
                        </h3>

                      </div>

                    </div>

                    <p className="mt-6 text-sm text-gray-500">
                      Applied:
                      {" "}
                      {new Date(
                        app.createdAt
                      ).toLocaleString()}
                    </p>

                  </div>
                )
              )}

            </div>

          )}

        </div>

      </main>

    </RoleGuard>
  );
}